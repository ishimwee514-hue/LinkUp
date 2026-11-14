# LinkUp

**A social connection platform for posts, moments, conversations, and everyday journeys.**

Repository: [ishimwee514-hue/LinkUp](https://github.com/ishimwee514-hue/LinkUp)

## What is included

- Responsive browser interface for desktop, tablet and mobile browsers.
- Social feed, moments, messaging preview, travel preview, profile and settings.
- Initial Node.js API foundation with a health endpoint.
- Automated Node.js tests and a GitHub Actions check workflow.
- Product, architecture, security and infrastructure documentation.

## Run the website

The current website is a static front-end prototype:

```bash
npm run start:web
```

## Run the API foundation

Use Node.js 20 or newer:

```bash
cp .env.example .env
npm run start:api
```

Then open `http://localhost:4000/api/health`.

## Run checks

```bash
npm test
```

## Current limitations

This is **not yet a production social network**. The browser interface still uses demonstration data. The new API only provides a health check; there is no authentication, database connection, persistent posts, real-time messaging, calls, file uploads, live transport inventory, ticketing, payment processing or production monitoring.

See:
- [Feature checklist](docs/FEATURES.md)
- [Architecture plan](docs/ARCHITECTURE.md)
- [Security plan](docs/SECURITY.md)
- [Infrastructure requirements](docs/INFRASTRUCTURE.md)

## Product versions

1. Website for Chrome and other modern browsers.
2. Android application.
3. iOS application.

All clients are intended to use the same backend API and account system. The mobile application projects and production infrastructure still need to be built and configured.

## Technology

- Current website: HTML, CSS and vanilla JavaScript.
- API foundation: Node.js built-in HTTP modules.
- Planned data store: managed PostgreSQL.
- Planned media storage: private object storage.
- Mobile direction: a shared React Native client approach, subject to implementation planning.

No license has been added. Choose a license before permitting reuse by others.
