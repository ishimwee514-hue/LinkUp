'use strict';
const path = require('node:path');
const fs = require('node:fs/promises');
const { Pool } = require('pg');
function createPool(connectionString = process.env.DATABASE_URL) {
  if (!connectionString) return null;
  return new Pool({
    connectionString, max: 10, idleTimeoutMillis: 30000, connectionTimeoutMillis: 5000,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: true } : undefined
  });
}
async function runMigrations(pool) {
  if (!pool) throw new Error('DATABASE_URL is required to run migrations.');
  const client = await pool.connect();
  try {
    await client.query('CREATE TABLE IF NOT EXISTS schema_migrations (version text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())');
    const version = '001_core_identity';
    const applied = await client.query('SELECT version FROM schema_migrations WHERE version = $1', [version]);
    if (applied.rowCount) return { applied: [] };
    const sql = await fs.readFile(path.join(__dirname, '..', 'infrastructure', 'database', 'migrations', version + '.sql'), 'utf8');
    await client.query('BEGIN');
    try {
      await client.query(sql);
      await client.query('INSERT INTO schema_migrations(version) VALUES ($1)', [version]);
      await client.query('COMMIT');
    } catch (error) { await client.query('ROLLBACK'); throw error; }
    return { applied: [version] };
  } finally { client.release(); }
}
module.exports = { createPool, runMigrations };
