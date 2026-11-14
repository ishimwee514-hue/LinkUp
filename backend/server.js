'use strict';
const http = require('node:http');
const { hashPassword, verifyPassword, createSessionToken, digestToken } = require('./security');
const COOKIE = 'linkup_session';
const SESSION_DAYS = 30;
const BODY_LIMIT = 16 * 1024;
const attempts = new Map();
function sendJson(res, status, data, extra = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer',
    'X-Frame-Options': 'DENY', 'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
    ...extra
  });
  res.end(JSON.stringify(data));
}
function readPort(value) {
  const port = Number(value || 4000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('API_PORT must be an integer between 1 and 65535.');
  return port;
}
function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (Buffer.byteLength(body) > BODY_LIMIT) {
        reject(Object.assign(new Error('Request body is too large.'), { statusCode: 413 }));
        req.destroy();
      }
    });
    req.on('end', () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch { reject(Object.assign(new Error('Request body must be valid JSON.'), { statusCode: 400 })); }
    });
    req.on('error', reject);
  });
}
function getCookie(req) {
  const item = (req.headers.cookie || '').split(';').map(v => v.trim()).find(v => v.startsWith(COOKIE + '='));
  return item ? decodeURIComponent(item.slice(COOKIE.length + 1)) : null;
}
function cookie(token, age) {
  return COOKIE + '=' + token + '; HttpOnly; SameSite=Lax; Path=/; Max-Age=' + age +
    (process.env.NODE_ENV === 'production' ? '; Secure' : '');
}
function clearedCookie() {
  return COOKIE + '=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0' +
    (process.env.NODE_ENV === 'production' ? '; Secure' : '');
}
function allowedOrigin(req) {
  return !process.env.APP_ORIGIN || !req.headers.origin || req.headers.origin === process.env.APP_ORIGIN;
}
function allowLoginAttempt(req) {
  const key = req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  let entry = attempts.get(key);
  if (!entry || entry.until < now) { entry = { count: 0, until: now + 900000 }; attempts.set(key, entry); }
  entry.count += 1;
  return entry.count <= 10;
}
function createServer({ pool = null } = {}) {
  return http.createServer(async (req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname;
    try {
      if (req.method === 'GET' && path === '/api/health')
        return sendJson(res, 200, { status: 'ok', service: 'linkup-api', timestamp: new Date().toISOString() });
      if (req.method === 'GET' && path === '/api/ready') {
        if (!pool) return sendJson(res, 503, { status: 'not_ready', reason: 'database_not_configured' });
        await pool.query('SELECT 1');
        return sendJson(res, 200, { status: 'ready', database: 'connected' });
      }
      if (path.startsWith('/api/auth/') && req.method === 'POST' && !allowedOrigin(req))
        return sendJson(res, 403, { error: 'origin_not_allowed' });

      if (req.method === 'POST' && path === '/api/auth/register') {
        if (!pool) return sendJson(res, 503, { error: 'service_unavailable', message: 'Account service is not configured yet.' });
        const input = await readJson(req);
        const email = String(input.email || '').trim().toLowerCase();
        const displayName = String(input.displayName || '').trim();
        const password = String(input.password || '');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 ||
            displayName.length < 2 || displayName.length > 60 || password.length < 12 || password.length > 128)
          return sendJson(res, 400, { error: 'invalid_registration', message: 'Use a valid email, a 2–60 character display name and a 12–128 character password.' });
        const passwordHash = await hashPassword(password);
        const client = await pool.connect();
        let user;
        try {
          await client.query('BEGIN');
          const created = await client.query('INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email', [email, passwordHash]);
          user = created.rows[0];
          await client.query('INSERT INTO profiles (user_id, display_name) VALUES ($1, $2)', [user.id, displayName]);
          await client.query('INSERT INTO privacy_settings (user_id) VALUES ($1)', [user.id]);
          await client.query('COMMIT');
        } catch (error) {
          await client.query('ROLLBACK');
          if (error.code === '23505') return sendJson(res, 409, { error: 'account_exists', message: 'An account with that email already exists.' });
          throw error;
        } finally { client.release(); }
        const token = createSessionToken();
        await pool.query('INSERT INTO sessions (user_id, token_hash, expires_at) VALUES ($1, $2, $3)',
          [user.id, digestToken(token), new Date(Date.now() + SESSION_DAYS * 86400000)]);
        return sendJson(res, 201, { user: { id: user.id, email: user.email, displayName } },
          { 'Set-Cookie': cookie(token, SESSION_DAYS * 86400) });
      }

      if (req.method === 'POST' && path === '/api/auth/login') {
        if (!pool) return sendJson(res, 503, { error: 'service_unavailable', message: 'Account service is not configured yet.' });
        if (!allowLoginAttempt(req)) return sendJson(res, 429, { error: 'too_many_attempts' }, { 'Retry-After': '900' });
        const input = await readJson(req);
        const email = String(input.email || '').trim().toLowerCase();
        const password = String(input.password || '');
        const found = await pool.query(
          'SELECT u.id, u.email, u.password_hash, p.display_name FROM users u JOIN profiles p ON p.user_id = u.id WHERE u.email = $1 AND u.status = $2',
          [email, 'active']);
        const user = found.rows[0];
        const valid = user ? await verifyPassword(password, user.password_hash) : false;
        if (!user || !valid) return sendJson(res, 401, { error: 'invalid_credentials', message: 'Email or password is incorrect.' });
        const token = createSessionToken();
        await pool.query('INSERT INTO sessions (user_id, token_hash, expires_at) VALUES ($1, $2, $3)',
          [user.id, digestToken(token), new Date(Date.now() + SESSION_DAYS * 86400000)]);
        return sendJson(res, 200, { user: { id: user.id, email: user.email, displayName: user.display_name } },
          { 'Set-Cookie': cookie(token, SESSION_DAYS * 86400) });
      }

      if (req.method === 'POST' && path === '/api/auth/logout') {
        const token = getCookie(req);
        if (pool && token) await pool.query('UPDATE sessions SET revoked_at = now() WHERE token_hash = $1 AND revoked_at IS NULL', [digestToken(token)]);
        return sendJson(res, 200, { status: 'signed_out' }, { 'Set-Cookie': clearedCookie() });
      }

      if (req.method === 'GET' && path === '/api/me') {
        if (!pool) return sendJson(res, 503, { error: 'service_unavailable', message: 'Account service is not configured yet.' });
        const token = getCookie(req);
        if (!token) return sendJson(res, 401, { error: 'authentication_required' });
        const found = await pool.query(
          "SELECT u.id, u.email, p.display_name FROM sessions s JOIN users u ON u.id=s.user_id JOIN profiles p ON p.user_id=u.id WHERE s.token_hash=$1 AND s.revoked_at IS NULL AND s.expires_at>now() AND u.status='active'",
          [digestToken(token)]);
        if (!found.rowCount) return sendJson(res, 401, { error: 'authentication_required' });
        const user = found.rows[0];
        return sendJson(res, 200, { user: { id: user.id, email: user.email, displayName: user.display_name } });
      }
      return sendJson(res, 404, { error: 'not_found', message: 'The requested API route does not exist.' });
    } catch (error) {
      if (error.statusCode) return sendJson(res, error.statusCode, { error: 'invalid_request', message: error.message });
      console.error('LinkUp API request failed:', error.message);
      return sendJson(res, 500, { error: 'internal_error', message: 'The request could not be completed.' });
    }
  });
}
if (require.main === module) {
  const port = readPort(process.env.API_PORT || process.env.PORT);
  const { createPool, runMigrations } = require('./database');
  const pool = createPool();
  const server = createServer({ pool });
  const start = async () => {
    if (pool && process.env.RUN_MIGRATIONS === 'true') await runMigrations(pool);
    server.listen(port, '0.0.0.0', () => console.log('LinkUp API listening on port ' + port));
  };
  start().catch(error => { console.error('LinkUp API could not start:', error.message); process.exit(1); });
  const shutdown = async () => server.close(async () => { if (pool) await pool.end(); process.exit(0); });
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}
module.exports = { createServer, readPort };
