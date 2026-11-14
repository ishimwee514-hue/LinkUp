# LinkUp infrastructure

Infrastructure is the supporting environment that lets the application store data, serve media, deliver notifications, run reliably, and protect users.

The repository currently contains no provisioned cloud infrastructure. These documents describe the services that must be selected and configured; adding these files does not create cloud accounts or deploy services.

## Required service categories

| Service | Purpose | Needed |
|---|---|---|
| API hosting | Runs the backend continuously over HTTPS | Before real accounts or shared features |
| PostgreSQL database | Stores users, profiles, posts, messages metadata, bookings and records | Before persistent features |
| Object storage | Stores images, videos and documents privately | Before real uploads |
| Secrets manager | Keeps database passwords and provider keys out of Git | Before deployment |
| Monitoring and backups | Detects failures and supports recovery | Before production |
| Email or SMS provider | Account verification and recovery messages | Before public account registration |

Real-time messaging, push notifications, payment processing, search infrastructure and media transcoding can be added when their corresponding product milestones are ready.

## Cost-conscious starting approach

Start with one managed application host, one managed PostgreSQL database and one private object-storage service. Compare free tiers, data regions, bandwidth, backups, sleep limits and overage pricing before choosing. Free tiers can change and are not a production availability guarantee.

Do not provision several overlapping services before the product needs them.
