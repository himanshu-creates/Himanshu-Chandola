import { generateChatReply } from '../../src/data/chatService.js';

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
    },
  });
}

export async function onRequestPost(context) {
  try {
    const { request, env } = context;
    const body = await request.json().catch(() => ({}));
    const geminiKey = env?.GEMINI_API_KEY || (typeof process !== 'undefined' && process.env?.GEMINI_API_KEY);
    const openaiKey = env?.OPENAI_API_KEY || (typeof process !== 'undefined' && process.env?.OPENAI_API_KEY);

    const result = await generateChatReply(body.messages, { geminiKey, openaiKey });
    const { status, ok: _ok, ...payload } = result;

    return new Response(JSON.stringify(payload), {
      status,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Cloudflare /api/chat error:', err?.message || err);
    return new Response(
      JSON.stringify({
        error: 'Unable to process your message right now. Please try again.',
        success: false,
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
