'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { hashPassword, verifyPassword, createSessionToken, digestToken } = require('./security');
test('passwords are hashed and verified', async () => {
  const password = 'correct-horse-battery-staple';
  const encoded = await hashPassword(password);
  assert.notEqual(encoded, password);
  assert.equal(await verifyPassword(password, encoded), true);
  assert.equal(await verifyPassword('wrong-password', encoded), false);
});
test('session tokens are random and stored as digests', () => {
  const a = createSessionToken(), b = createSessionToken();
  assert.notEqual(a, b);
  assert.notEqual(digestToken(a), a);
  assert.equal(digestToken(a).length, 64);
});
