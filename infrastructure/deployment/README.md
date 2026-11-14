# Deployment

## Current state

The website is a static prototype. The API foundation can run separately, but no production API host, database, domain, HTTPS configuration, deployment secrets or monitoring service is connected.

## Deployment requirements

1. Choose a host that supports the required Node.js version.
2. Configure the start command: `npm run start:api`.
3. Set `NODE_ENV=production` and a platform-provided `PORT` or `API_PORT`.
4. Add database and provider credentials through the host's secret manager only after those integrations exist.
5. Configure HTTPS, health checks, logs, alerts and backups.
6. Test deployment and recovery before allowing real users.

The existing static website can be hosted separately. Static hosting alone cannot run the API or provide a database.
