# LinkUp API

## Endpoints
- GET /api/health — process health.
- GET /api/ready — database readiness.
- POST /api/auth/register — create an account and profile.
- POST /api/auth/login — authenticate and issue an HttpOnly session cookie.
- POST /api/auth/logout — revoke the current session.
- GET /api/me — return the authenticated user's basic profile.

## Local setup
Use Node.js 20+ and PostgreSQL 15+. Create a local database, copy .env.example to .env, set DATABASE_URL and APP_ORIGIN, then run npm install, npm run db:migrate and npm run start:api.

## Security boundaries
Passwords use Node scrypt. Raw session tokens are issued only in HttpOnly, SameSite=Lax cookies; only SHA-256 token digests are stored. Cookies use Secure in production. Set APP_ORIGIN to the exact website origin.

The in-memory login limiter is only a single-process safeguard, not a distributed production rate limiter. Before public launch, add email verification, password reset, MFA/passkeys, session-management UI, a shared rate-limit store, security-event logging and independent security review. This is an initial foundation, not a complete production identity service.
