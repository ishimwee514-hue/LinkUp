# LinkUp feature checklist

Status labels: **Prototype** = front-end demonstration; **Foundation** = initial technical groundwork; **Planned** = not yet implemented for users.

## Browser and platform foundation
- [x] Responsive browser interface — Prototype
- [x] Node.js API health endpoint — Foundation; no product endpoints yet
- [x] Basic automated API tests — Foundation
- [x] GitHub Actions workflow definition — Foundation; check Actions for run results
- [ ] Android client — Planned
- [ ] iOS client — Planned
- [ ] Shared production API and account system — Planned

## Social
- [x] Feed layout, sample posts, local composer, likes and comment input — Prototype
- [x] Saved-post preview and suggested connections — Prototype
- [ ] Real accounts, follows and server-side permissions — Planned
- [ ] Persistent posts, comments, reactions and saved items — Planned
- [ ] Content reporting, blocking, moderation and feed ranking — Planned

## Moments and media
- [x] Moments/story visual layout — Prototype
- [ ] Image/video/document uploads and media processing — Planned
- [ ] Expiration, audience controls and story views — Planned
- [ ] Private file sharing, malware scanning and secure download links — Planned

## Messaging and calls
- [x] Conversation list and sample chat UI — Prototype
- [x] Local message composer — Prototype; messages are not delivered to other users
- [ ] Real-time messaging, persistence and read receipts — Planned
- [ ] Voice/video calls and secure call signalling — Planned
- [ ] End-to-end encryption and device/key lifecycle — Planned
- [ ] Attachments, blocking, abuse reporting and notification delivery — Planned

## Travel and payments
- [x] Trip-search form and demo result — Prototype; no live schedules
- [ ] Operator/route/schedule integration — Planned
- [ ] Seat maps, temporary seat holds and booking lifecycle — Planned
- [ ] Ticket generation, validation, cancellation and refunds — Planned
- [ ] Regulated payment provider, verified callbacks and reconciliation — Planned

## Financial organisation
- [ ] User-authorised income/expense records and transaction categories — Planned
- [ ] Budgets, summaries, receipts and exports — Planned
- [ ] Mobile Money/bank integrations through authorised providers — Planned
- [ ] Business transaction records and reports — Planned

## Accounts, security and operations
- [ ] Authentication, passkeys/MFA, recovery and session management — Planned
- [ ] Database schema, migrations, backups and restore tests — Planned
- [ ] Private storage, malware scanning and media access controls — Planned
- [ ] Monitoring, alerting, incident response and security testing — Planned
- [ ] Accessibility audit and production deployment — Planned

See [Architecture](ARCHITECTURE.md), [Security](SECURITY.md) and [Infrastructure](INFRASTRUCTURE.md) for dependencies and implementation order.
