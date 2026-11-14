# Database

PostgreSQL stores identity, profiles, privacy settings, sessions and audit events. The first migration is migrations/001_core_identity.sql.

Apply it by setting DATABASE_URL and running npm install followed by npm run db:migrate. The migration runner records versions and applies each SQL migration transactionally.

For production, use managed PostgreSQL with TLS, automated backups, tested restores, least-privilege credentials and network restrictions. Keep the connection string in the deployment secret manager, never in Git or browser code. No database instance is provisioned by this repository.
