# Database

## Recommended direction

Use managed PostgreSQL as the primary relational database. It supports the relationships and transactions needed for accounts, social content, conversations, and later transport bookings.

## Initial entities to design

- users and profiles
- sessions and trusted devices
- privacy settings and blocks
- posts, comments, reactions and saved items
- follows/friendships
- conversations, members and messages
- media metadata and access permissions
- audit events and moderation reports

Travel bookings and seat holds will need database transactions and constraints to prevent two users booking the same seat.

## Not provisioned yet

There is no database server, schema, migration history, backup schedule or connection secret in this repository. Those must be configured before persistent user data is implemented.

Never commit a real database URL or password. Use a secret manager in hosted environments.
