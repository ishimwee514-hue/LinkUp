# LinkUp core foundation — status

## Implemented in this stage
- PostgreSQL schema for accounts, profiles, privacy preferences, sessions and audit events.
- Versioned transactional migration runner.
- Registration, login, logout and authenticated current-user API routes.
- Password hashing with Node scrypt; plaintext passwords are not stored.
- Random session tokens with only token digests stored in PostgreSQL.
- HttpOnly, SameSite=Lax cookies; Secure in production.
- Basic request-size validation, optional origin checks, security headers and a basic per-process login attempt limit.
- Health and database-readiness endpoints.

## Not yet complete
- No PostgreSQL instance is provisioned or connected.
- No email verification, password reset, passkeys, MFA or session-management screen.
- Login limiting is process-local, not distributed.
- No profile editing, avatar upload, social graph, posts or messaging.
- No production deployment, monitoring, backup/restore verification or independent penetration test.

Set DATABASE_URL and APP_ORIGIN in the server environment, then run npm run db:migrate. This is a working backend foundation when connected to PostgreSQL, not a claim that LinkUp is ready for public registration or production use.
