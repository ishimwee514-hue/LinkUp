# LinkUp feature checklist

Status: **Prototype** means front-end demonstration; **Foundation** means backend groundwork; **Planned** means not implemented for users.

## Core foundation
- [x] Responsive browser prototype — Prototype
- [x] API health and database-readiness routes — Foundation
- [x] PostgreSQL schema and transactional migration runner — Foundation; database must be provisioned
- [x] Registration/login/logout/current-user API — Foundation; requires PostgreSQL
- [x] Scrypt password hashing and hashed session tokens — Foundation
- [x] HttpOnly session cookie and basic request protections — Foundation
- [x] Automated tests and CI workflow — Foundation
- [ ] Email verification and password recovery — Planned
- [ ] Passkeys/MFA and device/session management — Planned
- [ ] Distributed rate limiting and security monitoring — Planned
- [ ] Production database, HTTPS hosting, backups and restore tests — Planned
- [ ] Android and iOS clients — Planned

## Social and communication
- [x] Feed, sample posts, local composer, likes and comment input — Prototype
- [x] Conversation list and sample chat UI — Prototype
- [ ] Real profiles, follows, persistent posts, comments, reactions and saved items — Planned
- [ ] Blocking, reporting and moderation workflows — Planned
- [ ] Real-time messaging, bulk recipient management, voice/video calls and E2EE — Planned

## Moments, files and documents
- [x] Moments/story visual layout — Prototype
- [ ] Uploads, private storage, previews, media processing and malware scanning — Planned

## Everyday services
- [x] Trip-search form and demo result — Prototype
- [ ] Live routes, seat holds, bookings, tickets and refunds — Planned
- [ ] Financial records, budgets, business services and regulated payment integrations — Planned

See docs/CORE_FOUNDATION.md, docs/ARCHITECTURE.md, docs/SECURITY.md and docs/INFRASTRUCTURE.md.
