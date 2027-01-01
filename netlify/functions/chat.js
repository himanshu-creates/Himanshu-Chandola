import { generateChatReply } from '../../src/data/chatService.js';

export async function handler(event) {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method Not Allowed', success: false }),
    };
  }

  try {
    let body = {};
    try {
      body = JSON.parse(event.body || '{}');
    } catch {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Invalid request body.', success: false }),
      };
    }

    const result = await generateChatReply(body.messages, {
      geminiKey: process.env.GEMINI_API_KEY,
      openaiKey: process.env.OPENAI_API_KEY,
    });

    const { status, ok: _ok, ...payload } = result;
    return { statusCode: status, headers, body: JSON.stringify(payload) };
  } catch (err) {
    console.error('Netlify /api/chat error:', err?.message || err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: 'Unable to process your message right now. Please try again.',
        success: false,
      }),
    };
  }
}
