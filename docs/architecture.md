# Architecture Documentation

## System scope

The Rajo Smart Mobility system manages passenger registration, route discovery, ticketing, payment processing, live vehicle tracking, driver operations, reporting, analytics, and Odoo ERP synchronization.

## Application layers

1. Presentation layer: customer Flutter app, driver Flutter app, and React admin dashboard.
2. API layer: backend service with authentication, rate limiting, authorization, and JSON response envelopes.
3. Domain layer: users, routes, vehicles, trips, tickets, payments, notifications, GPS tracking, and analytics.
4. Integration layer: mobile money providers, Odoo ERP, GPS devices, and notification gateways.
5. Data layer: future PostgreSQL operational database, Redis cache, object storage, and analytics warehouse.

## Initial monorepo layout

```text
apps/backend          Backend API service
apps/customer_app     Customer mobile application for Android and iOS
apps/driver_app       Driver mobile application for Android
apps/admin-dashboard  Admin web dashboard
infra                 Infrastructure placeholders
docs                  Separate system documentation
```

## Main process mapping

| Diagram process | Initial implementation area |
| --- | --- |
| User management | `apps/backend/src/routes.js` login endpoint and seeded roles |
| Route and schedule management | `apps/backend/src/data.js` route seed data and public routes endpoint |
| Vehicle tracking | `apps/backend/src/routes.js` live tracking endpoint |
| Ticketing management | `apps/backend/src/routes.js` ticket creation and validation endpoints |
| Payment processing | Documented as a protected integration extension point |
| Reporting and analytics | `apps/backend/src/routes.js` admin dashboard endpoint |

## Deployment direction

The target production architecture should place the API behind a managed load balancer and web application firewall. All public traffic should use TLS, and all secrets should come from a managed secret store rather than source code.
