# LinkUp architecture and product plan

## Product purpose
LinkUp is a global social connection platform combining social posts, short-lived moments, direct messaging, profiles, discovery, and everyday journey/payment tools. The web experience is designed to adapt to desktop and mobile screens. The long-term target is a browser website plus Android and iOS applications sharing a common backend and account system.

## Current implementation
The current root website is a responsive front-end prototype using plain HTML, CSS, and JavaScript. It demonstrates navigation, feed posts, a local post composer, like controls, comment input, save-to-preview interactions, connection buttons, appearance toggle, message screens, and a trip-search preview.

**Important:** UI interactions are local demonstrations. There is no real authentication, database persistence, live messaging, upload service, trip inventory, seat reservation, payment processing, push notification, or production security configured. Do not represent a preview as a production service.

## Suggested future architecture
- `apps/web`: browser app; accessible and responsive.
- `apps/android`: Android client (React Native).
- `apps/ios`: iOS client (React Native).
- `frontend/components`: shared buttons, avatars, cards, dialogs, forms, navigation.
- `frontend/pages`: feed, moments, messages, discovery, profile, settings, travel.
- `frontend/state`: session, feed, conversations, and trip state.
- `backend/authentication`: registration, login, sessions, account recovery.
- `backend/users` and `backend/profiles`: identity, privacy settings, profile details.
- `backend/posts`, `comments`, `reactions`, `friendships`: social graph and feed content.
- `backend/messaging` and `notifications`: private conversations and notification delivery.
- `backend/search` and `feed`: discovery, ranking, pagination, and moderation.
- `backend/travel`: operators, route schedules, trip inventory, seat holds, bookings, tickets, refunds.
- `backend/payments`: payment provider integration, transaction status, reconciliation, refunds; never store raw card details.
- `infrastructure/database`: relational persistence and migrations.
- `infrastructure/storage`: secure image/video object storage.
- `infrastructure/queues`: asynchronous notifications and media processing.
- `infrastructure/monitoring`: logs, error reporting, metrics, and alerting.

## Core data entities
- User, Profile, Session, PrivacySetting
- Post, MediaAsset, Moment, Comment, Reaction, SavedItem
- Friendship/Follow, Conversation, ConversationMember, Message, Notification
- TransportOperator, Route, Stop, Trip, Seat, SeatHold, Booking, Ticket
- Payment, Refund, AuditEvent, ModerationReport

## Development phases
1. Confirm product rules and preserve this initial front-end baseline.
2. Establish application framework, shared types, linting, formatting, and tests.
3. Add authentication, user profiles, authorization, and database migrations.
4. Implement posts, comments, reactions, follows, saved items, and pagination.
5. Add secure media uploads and expiring moments.
6. Add real-time direct messaging, delivery state, and notifications.
7. Add trip operators/schedules, race-safe seat holds, booking lifecycle, and ticket verification.
8. Integrate a payment provider using server-side verification, idempotency, reconciliation, and refunds.
9. Add abuse reporting, moderation, privacy controls, rate limits, backups, and observability.
10. Build/test Android and iOS clients against the same documented API; then configure deployment and CI.

## Security and privacy requirements
- Enforce authorization on the server for every private resource.
- Store password hashes with a modern password-hashing algorithm; never store plaintext passwords.
- Validate and rate-limit inputs and endpoints.
- Use expiring, access-controlled media URLs where appropriate.
- Do not expose payment secrets or rely on client-side payment confirmation.
- Make seat holds and booking confirmation transactional to prevent double booking.
- Provide account deletion, data export, blocking, reporting, and privacy settings.
- Keep credentials in deployment secrets; never commit API keys or real personal data.

## Deployment
The repository can be hosted as a static front-end on GitHub Pages. Static hosting will only publish the demo interface; backend-dependent features must remain clearly marked as previews until their services are implemented.
