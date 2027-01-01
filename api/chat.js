import { generateChatReply } from '../src/data/chatService.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed', success: false });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const result = await generateChatReply(body.messages, {
      geminiKey: process.env.GEMINI_API_KEY,
      openaiKey: process.env.OPENAI_API_KEY,
    });

    const { status, ok: _ok, ...payload } = result;
    return res.status(status).json(payload);
  } catch (err) {
    console.error('API /api/chat error:', err?.message || err);
    return res.status(500).json({
      error: 'Unable to process your message right now. Please try again.',
      success: false,
    });
  }
}
