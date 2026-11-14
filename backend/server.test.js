'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { createServer, readPort } = require('./server');

function request(server, path) {
  const address = server.address();
  return new Promise((resolve, reject) => {
    http.get({
      hostname: '127.0.0.1',
      port: address.port,
      path
    }, response => {
      let body = '';
      response.setEncoding('utf8');
      response.on('data', chunk => { body += chunk; });
      response.on('end', () => resolve({
        statusCode: response.statusCode,
        headers: response.headers,
        body: JSON.parse(body)
      }));
    }).on('error', reject);
  });
}

test('health endpoint returns service status and safe response headers', async () => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));

  try {
    const response = await request(server, '/api/health');
    assert.equal(response.statusCode, 200);
    assert.equal(response.body.status, 'ok');
    assert.equal(response.body.service, 'linkup-api');
    assert.equal(typeof response.body.timestamp, 'string');
    assert.equal(response.headers['x-content-type-options'], 'nosniff');
    assert.equal(response.headers['cache-control'], 'no-store');
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});

test('unknown API routes return a JSON 404', async () => {
  const server = createServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));

  try {
    const response = await request(server, '/api/unknown');
    assert.equal(response.statusCode, 404);
    assert.equal(response.body.error, 'not_found');
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});

test('port validation rejects invalid values', () => {
  assert.equal(readPort('4000'), 4000);
  assert.throws(() => readPort('0'), /API_PORT/);
  assert.throws(() => readPort('not-a-port'), /API_PORT/);
});
