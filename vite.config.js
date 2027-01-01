import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import viteCompression from 'vite-plugin-compression';
import { generateSeoHtml } from './seo-plugin.js';
import { generateChatReply } from './src/data/chatService.js';

const START_PAGE_PATHS = new Set(['/start', '/start/']);

function rewriteStartPage(req, _res, next) {
  const [pathname, query = ''] = req.url.split('?');
  if (START_PAGE_PATHS.has(pathname)) {
    req.url = `/start/index.html${query ? `?${query}` : ''}`;
  }
  next();
}

function serveStaticStartPage() {
  return {
    name: 'serve-static-start-page',
    configureServer(server) {
      server.middlewares.use(rewriteStartPage);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewriteStartPage);
    },
  };
}

function chatApiPlugin(env) {
  return {
    name: 'chat-api-dev-middleware',
    configureServer(server) {
      server.middlewares.use('/api/chat', (req, res, next) => {
        if (req.method === 'OPTIONS') {
          res.statusCode = 204;
          return res.end();
        }
        if (req.method !== 'POST') return next();

        let rawBody = '';
        req.on('data', (chunk) => {
          rawBody += chunk;
        });
        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json');
          try {
            const body = JSON.parse(rawBody || '{}');
            const result = await generateChatReply(body.messages, {
              geminiKey: process.env.GEMINI_API_KEY || env.GEMINI_API_KEY,
              openaiKey: process.env.OPENAI_API_KEY || env.OPENAI_API_KEY,
            });
            const { status, ok: _ok, ...payload } = result;
            res.statusCode = status;
            return res.end(JSON.stringify(payload));
          } catch (err) {
            console.error('Local /api/chat error:', err?.message || err);
            res.statusCode = 500;
            return res.end(
              JSON.stringify({
                error: 'Unable to process your message right now. Please try again.',
                success: false,
              })
            );
          }
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      serveStaticStartPage(),
      react(),
      viteCompression(),
      generateSeoHtml(),
      chatApiPlugin(env),
    ],
    server: {
      proxy: {
        '/sanity-cdn': {
          target: 'https://cdn.sanity.io',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/sanity-cdn/, ''),
        },
      },
    },
  };
});
