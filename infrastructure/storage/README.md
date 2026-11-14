# File and media storage

User uploads must be stored in private object storage, not inside the application repository or a public website folder.

Required controls before launch:

- private buckets by default
- short-lived signed upload and download URLs
- server-side ownership and access checks
- file size and type limits
- malware scanning and safe media processing
- quotas, rate limits and retention/deletion rules
- backups and access logging

No storage provider or bucket is connected yet. The current website does not upload or persist user files.
