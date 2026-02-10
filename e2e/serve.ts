/**
 * Simple HTTP server for E2E testing
 * Serves the fixture-site directory on localhost:3123
 */
import { serve } from 'bun';

const PORT = 3123;

const server = serve({
  port: PORT,
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname === '/' ? '/index.html' : url.pathname;
    const filePath = `./e2e/fixture-site${path}`;
    
    try {
      const file = Bun.file(filePath);
      if (await file.exists()) {
        return new Response(file);
      }
      return new Response('Not Found', { status: 404 });
    } catch {
      return new Response('Not Found', { status: 404 });
    }
  },
});

console.log(`E2E fixture server running at http://localhost:${PORT}`);

// Keep alive
process.stdin.resume();
