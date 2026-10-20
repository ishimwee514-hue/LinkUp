# LinkUp

**A social connection platform for posts, moments, conversations, and everyday journeys.**

Repository: [ishimwee514-hue/LinkUp](https://github.com/ishimwee514-hue/LinkUp)

## What is included

- Responsive website interface for desktop, tablet, and mobile browsers.
- Social feed with sample posts, a post composer, likes, comment input, and saved-post preview.
- Moments/story views and people suggestions.
- Messaging interface with local-only demonstration messages.
- Move & pay travel section with a trip-search preview.
- Profile, settings, light/dark appearance, and search interactions.
- Product architecture, feature checklist, and development phases in `docs/`.

## Run locally

This is a static front-end prototype; no build step is required.

1. Download or clone the repository.
2. Open `index.html` in a browser, or run a static server:

```bash
npx serve .
```

The optional `npm test` script checks JavaScript syntax with Node.js.

## Current limitations

This is **not yet a production social network**. The current demo does not include real account registration/login, a database, durable post storage, real-time message delivery, image/video uploads, live transport schedules, seat reservations, ticket issuance, or payment processing. Demo content and actions are local to the browser. No real payments are taken.

See [Feature checklist](docs/FEATURES.md) and [Architecture and product plan](docs/ARCHITECTURE.md) for the scope and next steps.

## Planned product versions

1. Website accessible in Chrome and other modern browsers.
2. Android app.
3. iOS app.

All clients should ultimately use a shared, secure backend and API. Backend services, mobile apps, automated integration tests, and production deployment still need implementation.

## Technology

- HTML, CSS, and vanilla JavaScript for the current interface.
- Future direction: React Native for mobile clients, shared API services, a relational database, secure media storage, and a payment provider integration.

## License

No license has been added yet. Ask the repository owner to choose a license before permitting reuse by others.
