import http from 'node:http';
import { config } from './config.js';
import { applySecurityHeaders, createRateLimiter } from './security.js';
import { handleRoute, sendJson } from './routes.js';

const rateLimit = createRateLimiter();

// The HTTP server is dependency-light so security behavior is visible in the starter code.
export function createServer() {
  return http.createServer(async (request, response) => {
    try {
      applySecurityHeaders(response);
      if (request.method === 'OPTIONS') return response.end();
      const ipAddress = request.socket.remoteAddress || 'unknown';
      if (!rateLimit(ipAddress)) return sendJson(response, 429, { success: false, message: 'Too many requests.' });
      await handleRoute(request, response);
    } catch (error) {
      sendJson(response, error.message === 'Request body too large' ? 413 : 400, { success: false, message: error.message });
    }
  });
}

// Direct execution starts the API, while tests import createServer without binding a port.
if (import.meta.url === `file://${process.argv[1]}`) {
  createServer().listen(config.port, () => {
    console.log(`Rajo backend listening on port ${config.port}`);
  });
}
