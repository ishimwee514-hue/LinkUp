'use strict';
const { createPool, runMigrations } = require('./database');
async function main() {
  const pool = createPool();
  if (!pool) throw new Error('Set DATABASE_URL before running migrations.');
  try {
    const result = await runMigrations(pool);
    console.log(result.applied.length ? 'Applied: ' + result.applied.join(', ') : 'Database schema is already up to date.');
  } finally { await pool.end(); }
}
main().catch(error => { console.error('Migration failed:', error.message); process.exitCode = 1; });
