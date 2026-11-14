'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { createServer, readPort } = require('./server');
function request(server, path) {
  return new Promise((resolve, reject) => {
    http.get({ hostname: '127.0.0.1', port: server.address().port, path }, response => {
      let body = '';
      response.setEncoding('utf8');
      response.on('data', chunk => { body += chunk; });
      response.on('end', () => resolve({ statusCode: response.statusCode, headers: response.headers, body: JSON.parse(body) }));
    }).on('error', reject);
  });
}
async function withServer(fn) {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try { await fn(server); } finally { await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve())); }
}
test('health endpoint returns status and security headers', async () => withServer(async server => {
  const response = await request(server, '/api/health');
  assert.equal(response.statusCode, 200);
  assert.equal(response.body.status, 'ok');
  assert.equal(response.body.service, 'linkup-api');
  assert.equal(response.headers['x-content-type-options'], 'nosniff');
  assert.equal(response.headers['cache-control'], 'no-store');
}));
test('unknown API routes return JSON 404', async () => withServer(async server => {
  const response = await request(server, '/api/unknown');
  assert.equal(response.statusCode, 404);
  assert.equal(response.body.error, 'not_found');
}));
test('account endpoints fail closed when database is not configured', async () => withServer(async server => {
  const response = await request(server, '/api/ready');
  assert.equal(response.statusCode, 503);
}));
test('port validation rejects invalid values', () => {
  assert.equal(readPort('4000'), 4000);
  assert.throws(() => readPort('0'), /API_PORT/);
  assert.throws(() => readPort('invalid'), /API_PORT/);
});
