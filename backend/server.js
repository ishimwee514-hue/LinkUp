'use strict';

const http = require('node:http');

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'X-Frame-Options': 'DENY'
  });
  response.end(JSON.stringify(payload));
}

function createServer() {
  return http.createServer((request, response) => {
    if (request.method === 'GET' && request.url === '/api/health') {
      return sendJson(response, 200, {
        status: 'ok',
        service: 'linkup-api',
        timestamp: new Date().toISOString()
      });
    }

    return sendJson(response, 404, {
      error: 'not_found',
      message: 'The requested API route does not exist.'
    });
  });
}

function readPort(value) {
  const port = Number(value || 4000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('API_PORT must be an integer between 1 and 65535.');
  }
  return port;
}

if (require.main === module) {
  const port = readPort(process.env.API_PORT || process.env.PORT);
  const server = createServer();

  server.listen(port, '0.0.0.0', () => {
    console.log(`LinkUp API listening on port ${port}`);
  });

  const shutdown = () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10000).unref();
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

module.exports = { createServer, readPort };
