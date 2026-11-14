# LinkUp API foundation

This folder contains the first backend foundation. It currently uses Node.js built-in modules, so there are no third-party runtime dependencies.

## Run locally

Use Node.js 20 or newer:

```bash
cp .env.example .env
npm run start:api
```

The API listens on port 4000 by default. Check it at:

```
http://localhost:4000/api/health
```

## Current scope

- A minimal HTTP server.
- A health endpoint for deployment checks.
- Basic response security headers.
- A test suite using Node's built-in test runner.

This is not yet an application API. It has no user accounts, database, sessions, posts, messages, uploads, payment endpoints, or production-grade security controls. Do not send real user information to it.

## Next backend milestones

1. Select and provision PostgreSQL.
2. Add schema migrations and a data-access layer.
3. Integrate a maintained authentication provider/library.
4. Add server-side authorization and request validation.
5. Implement social features behind authenticated API routes.
6. Add private media storage and background processing.
7. Add rate limiting, monitoring, audit events, and operational runbooks.

Do not add credentials to source files. Use local ignored `.env` files for development and the hosting provider's secret manager for deployment.
