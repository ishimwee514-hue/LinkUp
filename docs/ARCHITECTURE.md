# LinkUp architecture and product plan

## Product purpose

LinkUp is a global social connection platform combining social posts, moments, communication, profiles, discovery, file sharing, everyday financial organisation and selected services. The target remains three clients: a browser website, Android app and iOS app, all using one shared backend and account system.

## Current implementation

### Browser client

The root-level `index.html`, `styles.css` and `app.js` files provide a responsive HTML/CSS/JavaScript prototype. Feed, moments, messaging, profile, settings and travel interactions are demonstrations using browser-local state. They are not connected to real user accounts or shared data.

### Backend foundation

`backend/server.js` is a minimal Node.js HTTP service. It currently exposes only `GET /api/health`, basic response headers and a configurable port. It has no database, authentication, user-facing product endpoints or production hardening.

### Quality checks

`.github/workflows/ci.yml` defines JavaScript syntax checks and Node's built-in test runner for pushes and pull requests targeting `main`. A workflow definition is not proof that a run has passed; check the Actions results for each commit.

## Current status

Implemented in the repository:
- Browser prototype.
- Minimal API health endpoint.
- Basic automated tests for the health endpoint and port validation.
- GitHub Actions CI workflow definition.
- Security, infrastructure and feature planning documents.

Not implemented:
- Real registration, login, passkeys, sessions or account recovery.
- Database persistence, migrations or server-side authorisation.
- Durable posts, comments, follows, saved items or private profiles.
- Real-time messaging, calls or end-to-end encryption.
- Private file uploads, malware scanning or media processing.
- Financial transaction tracking or payment processing.
- Live transport schedules, seat holds, ticketing or refunds.
- Android/iOS application projects.
- Production hosting, monitoring, backups and incident response.

## Target architecture

- `apps/`: browser, Android and iOS clients.
- `backend/authentication`: identity, sessions, recovery and device management.
- `backend/users` and `backend/profiles`: user identity, profile data and privacy settings.
- `backend/posts`, `comments`, `reactions`, `relationships`: social graph and content.
- `backend/messaging` and `notifications`: private conversations and notification delivery.
- `backend/files`: upload authorisation and media metadata.
- `backend/travel`: operators, routes, trips, seat holds, bookings and tickets.
- `backend/finance`: user-authorised financial records and regulated provider integrations.
- `infrastructure/database`: PostgreSQL schema and migrations.
- `infrastructure/storage`: private object storage.
- `infrastructure/deployment`: hosting, HTTPS and runtime configuration.
- `infrastructure/monitoring`: logs, metrics, alerts, backups and incident response.

## Core data entities to design

- User, Profile, Session, TrustedDevice, PrivacySetting
- Post, MediaAsset, Moment, Comment, Reaction, SavedItem
- Friendship/Follow, Block, Conversation, ConversationMember, Message, Notification
- TransportOperator, Route, Stop, Trip, Seat, SeatHold, Booking, Ticket
- FinancialAccountReference, TransactionRecord, Payment, Refund, AuditEvent, ModerationReport

## Development phases

1. Establish and verify the API foundation and CI checks.
2. Select and provision PostgreSQL; add schema migrations and data-access tests.
3. Add authentication, session management, account recovery and server-side authorisation.
4. Implement social profiles, posts, comments, reactions, follows and saved items.
5. Add secure media uploads and expiring moments.
6. Add messaging, device/session controls, abuse reporting and notification delivery.
7. Add operator/route data and race-safe booking and ticket lifecycle.
8. Add financial records and payment-provider integrations only after legal and partner review.
9. Add production monitoring, backups, restore tests, rate limits and security reviews.
10. Build Android and iOS clients against the same documented API.

## Security requirements

- Enforce authorisation on the server for every private resource and action.
- Use a maintained authentication solution and secure session handling.
- Validate input, rate-limit sensitive endpoints and protect against common web vulnerabilities.
- Use private object storage and short-lived access links.
- Keep credentials in deployment secrets; never commit API keys or real personal data.
- Do not expose payment secrets or rely on client-side payment confirmation.
- Make booking and seat-hold operations transactional to prevent double booking.
- Provide blocking, reporting, privacy controls, data export and account deletion.

See [Security plan](SECURITY.md) and [Infrastructure requirements](INFRASTRUCTURE.md).

## Deployment

The website may be hosted as a static site, but the API requires a Node.js-capable host. Persistent features require a managed database and private object storage. No cloud provider, production database, domain, deployment secret or monitoring service is connected yet.
