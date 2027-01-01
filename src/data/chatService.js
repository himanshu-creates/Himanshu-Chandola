import {
  CANDIDATE_GEMINI_MODELS,
  SYSTEM_PROMPT,
  buildLocalFallbackReply,
} from './portfolioKnowledge.js';

const REQUEST_TIMEOUT_MS = 12000;

async function fetchWithTimeout(url, options, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function normalizeGeminiContents(messages) {
  const firstUserIdx = messages.findIndex((m) => m.role === 'user');
  const sliced = firstUserIdx > 0 ? messages.slice(firstUserIdx) : messages;
  const contents = [];

  for (const m of sliced) {
    const text = String(m.content || '').trim();
    if (!text) continue;
    const role = m.role === 'assistant' ? 'model' : 'user';
    if (contents.length > 0 && contents[contents.length - 1].role === role) {
      contents[contents.length - 1].parts[0].text += `\n${text}`;
    } else {
      contents.push({ role, parts: [{ text }] });
    }
  }
  return contents;
}

export async function generateChatReply(messages, { geminiKey, openaiKey } = {}) {
  const sanitized = (Array.isArray(messages) ? messages : [])
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && String(m.content || '').trim())
    .slice(-20)
    .map((m) => ({ role: m.role, content: String(m.content).trim().slice(0, 2000) }));

  if (sanitized.length === 0) {
    return { ok: false, status: 400, error: 'Please enter a message to start the conversation.' };
  }

  // 1. Live Google Gemini
  if (geminiKey) {
    const contents = normalizeGeminiContents(sanitized);
    for (const model of CANDIDATE_GEMINI_MODELS) {
      try {
        const aiRes = await fetchWithTimeout(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-goog-api-key': geminiKey,
            },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
              contents,
              generationConfig: {
                maxOutputTokens: 1024,
              },
            }),
          }
        );

        if (aiRes.ok) {
          const data = await aiRes.json();
          const reply = data?.candidates?.[0]?.content?.parts
            ?.map((p) => p.text || '')
            .join('')
            .trim();
          if (reply) {
            return { ok: true, status: 200, reply, success: true, mode: 'live', provider: 'gemini' };
          }
        } else {
          console.warn(`[chat] Gemini model ${model} returned HTTP ${aiRes.status}`);
        }
      } catch (err) {
        console.warn(`[chat] Gemini model ${model} failed:`, err?.name || err?.message);
      }
    }
  }

  // 2. Live OpenAI fallback
  if (openaiKey) {
    try {
      const aiRes = await fetchWithTimeout('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...sanitized,
          ],
          temperature: 0.6,
          max_tokens: 800,
        }),
      });

      if (aiRes.ok) {
        const data = await aiRes.json();
        const reply = data?.choices?.[0]?.message?.content?.trim();
        if (reply) {
          return { ok: true, status: 200, reply, success: true, mode: 'live', provider: 'openai' };
        }
      } else {
        console.warn(`[chat] OpenAI returned HTTP ${aiRes.status}`);
      }
    } catch (err) {
      console.warn('[chat] OpenAI request failed:', err?.name || err?.message);
    }
  }

  // 3. Reliable local knowledge fallback (never exposes raw backend errors or keys)
  return {
    ok: true,
    status: 200,
    reply: buildLocalFallbackReply(sanitized),
    success: true,
    mode: 'fallback',
    configured: Boolean(geminiKey || openaiKey),
  };
}
