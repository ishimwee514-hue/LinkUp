# LinkUp security and privacy plan

**Status:** Design baseline for implementation. This document describes controls LinkUp must implement; it does not mean those controls are already active.

## Security principles

1. **Privacy by design:** collect only the data needed for a clearly explained feature.
2. **Least privilege:** every user, service, and administrator receives only the access required for their task.
3. **Secure by default:** private information and location are not public unless the user deliberately chooses to share them.
4. **Risk-based protection:** increase verification when an action or session is genuinely risky, rather than repeatedly interrupting normal use.
5. **Clear user control:** explain security events and restrictions, provide account recovery, and make device/session management understandable.
6. **Defence in depth:** do not depend on one security feature to protect the platform.

## Current security status

The current repository is a static HTML/CSS/JavaScript prototype. It has no production authentication, server, database, private messaging service, file storage, payment processing, or deployed security monitoring. Browser-only interactions are demonstrations and must not be treated as secure accounts or private communications.

Do not put passwords, API keys, payment credentials, private user information, or production secrets in this repository or browser JavaScript.

## Required security controls

### 1. Accounts and sessions
- Use a reputable authentication implementation and secure password hashing if passwords are supported.
- Prefer passkeys where supported; offer multi-factor authentication and recovery codes as additional options.
- Protect sessions with secure, HttpOnly, SameSite cookies when using a browser session.
- Rotate session identifiers after login and privilege changes; expire and revoke sessions on logout, password reset, and suspicious activity.
- Provide a device/session page showing active sessions, approximate device details, last activity, and a way to sign out remotely.
- Rate-limit login, recovery, verification, and other abuse-prone endpoints.
- Notify users about meaningful new-device logins and account-security changes.

### 2. Authorization and privacy
- Enforce access rules on the server for every private object and action; hiding a button in the interface is not authorization.
- Check conversation membership before returning messages or attachments.
- Check post audience, profile visibility, blocks, and relationship rules before returning social content.
- Make location sharing opt-in, purpose-specific, time-limited, and revocable.
- Provide block, report, mute, and audience controls.
- Support user data export and account deletion with a documented retention policy for records that must legally be retained.

### 3. Messages and calls
- Use a reviewed end-to-end encryption protocol/library for private conversations rather than inventing cryptography.
- Design for multiple devices, key changes, device removal, and safe recovery before enabling encrypted messaging.
- Protect call signalling and media transport; do not claim calls are end-to-end encrypted until this is implemented and independently tested.
- Make message requests, blocking, reporting, and unknown-contact controls available.
- Explain backup encryption and recovery trade-offs before users enable backups.

### 4. Files and media
- Validate file size, type, and content on the server; do not trust the filename or browser-provided MIME type.
- Scan uploads for malware and store uploads outside executable application paths.
- Use private object storage and short-lived, access-controlled download links.
- Apply per-user quotas, upload rate limits, and safe image/video processing.
- Do not expose private file URLs through public logs or analytics.

### 5. Payments and financial records
- Initially integrate with appropriately regulated payment providers; do not hold customer funds or operate a payment service without the required legal review and authorisation.
- Keep provider secret keys on the server, never in frontend code.
- Verify payment callbacks server-side, use idempotency keys, and reconcile provider records.
- Require explicit confirmation for sensitive transfers and clearly show recipient, amount, fees, and status.
- Never store raw card security codes or collect banking passwords.
- Restrict access to financial records and keep tamper-evident audit events.
- Never sell identifiable private transaction histories.

### 6. Platform and infrastructure
- Require HTTPS in production and use modern transport-security configuration.
- Store secrets in deployment secret managers; rotate exposed credentials.
- Use parameterised database queries, input validation, output encoding, and protection against common web vulnerabilities.
- Apply least-privilege service/database accounts and separate development from production.
- Encrypt sensitive data at rest and protect backups with separate access controls.
- Keep security-relevant logs, monitor abnormal activity, and avoid logging passwords, tokens, message contents, or unnecessary personal data.
- Establish dependency updates, code review, automated security checks, vulnerability reporting, and an incident-response procedure.

### 7. Community safety and account protection
- Provide reporting and blocking flows for harassment, impersonation, scams, spam, and harmful content.
- Use proportionate rate limits and abuse detection; provide explanations and an appeal path for significant enforcement decisions.
- Avoid treating automated risk scores as conclusive proof of wrongdoing.
- Protect users from phishing with clear official-domain information and warnings about suspicious links.

## Security without unnecessary friction

- Keep routine protection mostly in the background.
- Ask for extra verification when risk is elevated or when a sensitive action requires it.
- Explain why a restriction or verification step is being requested.
- Provide accessible account recovery and a way to review and revoke trusted devices.
- Let users control notification, privacy, and sharing preferences.
- Do not repeatedly request identity documents without a lawful, necessary, and proportionate reason.

## Implementation order

1. **Before backend launch:** threat model, data inventory, privacy rules, trusted dependencies, secure configuration, and security review.
2. **Account foundation:** authentication, session management, recovery, authorization, rate limits, and audit events.
3. **Social foundation:** server-side privacy enforcement, blocking, reporting, moderation workflows, and safe media upload.
4. **Communication:** reviewed end-to-end encryption design, device/key lifecycle, secure call transport, and abuse controls.
5. **Financial and travel services:** provider/legal review, transactional booking logic, verified payment callbacks, reconciliation, and fraud controls.
6. **Operations:** monitoring, backups and restore tests, dependency patching, incident response, penetration testing, and ongoing review.

## Verification standards and references

Use established guidance as engineering references, adapting it to the actual technology stack:
- OWASP Application Security Verification Standard (ASVS): https://owasp.org/www-project-application-security-verification-standard/
- OWASP Mobile Application Security: https://mas.owasp.org/
- OWASP Cheat Sheet Series: https://cheatsheetseries.owasp.org/
- NIST Cybersecurity Framework 2.0: https://www.nist.gov/cyberframework

A feature is not complete merely because its interface exists. Mark a security control as implemented only after the server-side behaviour, tests, operational configuration, and user-facing explanation have been verified.
