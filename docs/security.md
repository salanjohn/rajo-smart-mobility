# Security Documentation

## Security principles

The first implementation follows secure-by-default principles: minimize exposed data, enforce roles before sensitive operations, reject malformed input, protect browser clients with headers, and keep secrets configurable through environment variables.

## Implemented controls

| Control | Location | Purpose |
| --- | --- | --- |
| Security headers | `apps/backend/src/security.js` | Reduces clickjacking, content sniffing, and browser permission risks |
| CORS allowlist | `apps/backend/src/security.js` | Restricts browser origins to the configured admin or client domain |
| Rate limiting | `apps/backend/src/security.js` | Slows brute-force and abuse attempts |
| Signed bearer tokens | `apps/backend/src/security.js` | Detects tampering before role checks |
| Timing-safe signature comparison | `apps/backend/src/security.js` | Reduces signature oracle leakage |
| Request body limit | `apps/backend/src/routes.js` | Prevents simple memory exhaustion attacks |
| Role-based authorization | `apps/backend/src/routes.js` | Separates passenger, driver, and admin permissions |

## Required production hardening

1. Replace the development token secret with a managed secret.
2. Replace sample login with passwordless OTP or password hashing through a vetted identity provider.
3. Add refresh-token rotation and token revocation.
4. Add persistent audit logs for login, ticket validation, admin changes, payments, and Odoo sync events.
5. Add database row-level access controls and encrypted backups.
6. Enforce HTTPS and certificate pinning on mobile production builds.
7. Add dependency scanning, static analysis, and container image scanning in CI.
8. Validate mobile money and Odoo webhooks with provider signatures and replay protection.

## Data protection notes

Passenger phone numbers, payment references, QR ticket identifiers, driver documents, and GPS traces are sensitive data. Production implementations must encrypt data in transit and at rest, limit data retention, and expose only role-appropriate views.
