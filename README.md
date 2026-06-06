# Rajo Smart Mobility System

Rajo Smart Mobility is a secure starter platform for public transportation operations. The repository now contains an initial backend API, Android and iOS customer app scaffold, Android driver app scaffold, React admin dashboard scaffold, and separate technical documentation.

## Applications

| Path | Purpose | Platform |
| --- | --- | --- |
| `apps/backend` | API foundation for users, routes, tracking, tickets, validation, and admin metrics | Node.js service |
| `apps/customer_app` | Passenger journey app for route search, live tracking, tickets, payments, and profile | Android and iOS Flutter app |
| `apps/driver_app` | Driver operations app for assigned routes, trip state, QR validation, incidents, and maintenance | Android Flutter app |
| `apps/admin-dashboard` | Operations dashboard for administrators | React web app |

## Security-first baseline

The starter backend includes signed bearer tokens, role-based access checks, security headers, CORS controls, request body limits, rate limiting, stable JSON envelopes, and seeded roles for passenger, driver, and admin flows.

## Documentation

Detailed documentation is separated under `docs/`:

- `docs/architecture.md` describes the system architecture and modules.
- `docs/security.md` describes the security baseline and next hardening steps.
- `docs/api.md` describes the initial REST endpoints.
- `docs/apps.md` describes customer, driver, and admin application responsibilities.
- `docs/data-model.md` describes the initial data model mapped from the provided diagrams.

## Local commands

```bash
npm test
npm run start:backend
```

## Implementation status

This is the first committed foundation. It is ready for iterative work on persistent databases, native platform generation, full authentication, payment provider adapters, Odoo integration, GPS ingestion, and production infrastructure.
