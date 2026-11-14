# LinkUp infrastructure and external setup checklist

**Status:** Planning and initial API foundation only. No cloud services have been provisioned by this repository change.

## What must exist outside GitHub

| Requirement | Why LinkUp needs it | When |
|---|---|---|
| Backend hosting | Keeps API available to web and mobile clients | Before shared accounts/features |
| PostgreSQL | Durable, consistent user and product data | Before persistence |
| Private object storage | Photos, videos and documents | Before uploads |
| Secret manager | Protects database and provider credentials | Before deployment |
| Domain and HTTPS | Trusted secure access to production services | Before public launch |
| Monitoring and backups | Detects incidents and recovers data | Before production |
| Email/SMS provider | Verification and account recovery | Before registration |
| Push notification provider | Alerts mobile users | When mobile apps are built |
| Payment provider/regulated partner | Payments and payouts | Only after legal and partner review |

## Practical first deployment

A cost-conscious first environment can use:
- one managed Node.js application host
- one managed PostgreSQL database
- one private object-storage bucket
- the host's built-in environment-variable/secret manager
- GitHub Actions for automated checks

Compare data location, free-tier limits, sleeping behaviour, backup options, bandwidth, and future pricing before selecting vendors. No provider has been selected or connected yet.

## Rwanda-specific payment note

LinkUp should not hold customer funds or process payments independently at this stage. For future Mobile Money or card payments, first identify a properly authorised payment provider/partner and obtain qualified advice on applicable National Bank of Rwanda, AML, consumer-protection and data-protection requirements. Payment credentials and webhook secrets must remain server-side.

## Setup tasks the project owner must complete

- Create or choose the hosting, database and storage accounts.
- Choose a domain when ready.
- Add production secrets through the hosting dashboard, never in GitHub source files.
- Review provider terms, data-region options and pricing.
- Approve any paid service before enabling billing.

## Current limitations

The new API only exposes a health check. It is not yet connected to a database and does not support accounts, posts, messaging, uploads, calls, transport inventory, tickets or payments.
