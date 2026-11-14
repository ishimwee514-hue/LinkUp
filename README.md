# LinkUp

A social connection platform for posts, moments, conversations, documents and everyday services.

## Product direction
LinkUp is planned for three clients: a browser website, Android application and iOS application. All clients will use the same backend and account system.

## Current implementation
- Responsive browser prototype with demonstration social, messaging and travel screens.
- Node.js API with health/readiness, registration, login, logout and current-user endpoints.
- PostgreSQL schema and transactional migrations for identity, profiles, privacy settings, sessions and audit events.
- Password hashing, hashed session tokens, HttpOnly cookies and basic request protections.
- Automated tests and GitHub Actions checks.

## Backend setup
Use Node.js 20+ and PostgreSQL 15+. Copy .env.example to .env, configure DATABASE_URL and APP_ORIGIN, then run:

~~~sh
npm install
npm run db:migrate
npm run start:api
~~~

The API listens on port 4000 by default. Check /api/health and /api/ready.

## Tests
Run npm install and npm test.

## Important limitations
The repository does not provision a database, hosting, domain, secret store, email/SMS provider or monitoring. Do not open public registration until PostgreSQL, HTTPS, email verification, password recovery, shared rate limiting, monitoring and a security review are in place. Social feeds, real-time messaging/calls, file uploads, payments, transport booking and native mobile apps remain future work.

See docs/CORE_FOUNDATION.md, docs/FEATURES.md, docs/ARCHITECTURE.md, docs/SECURITY.md and docs/INFRASTRUCTURE.md.
