# API Documentation

## Base URL

Local development uses `http://localhost:3000/api/v1`. Production must use HTTPS.

## Response envelope

```json
{
  "success": true,
  "data": {}
}
```

Error responses use the same envelope shape with `success` set to `false` and a safe `message` value.

## Authentication

Protected endpoints require an `Authorization: Bearer <access_token>` header. The starter implementation issues signed development tokens through the login endpoint.

## Endpoints

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/health` | Public | Service health check |
| POST | `/api/v1/auth/login` | Public | Development login by seeded phone number |
| GET | `/api/v1/routes` | Public | List active routes |
| GET | `/api/v1/tracking/live` | Public | List live vehicle positions for route discovery |
| POST | `/api/v1/tickets` | Passenger or admin | Create a ticket and QR code |
| POST | `/api/v1/tickets/validate` | Driver or admin | Validate a passenger QR ticket |
| GET | `/api/v1/admin/dashboard` | Admin | Return operations summary metrics |

## Seeded login identities

| Role | Phone |
| --- | --- |
| Passenger | `+252610000001` |
| Driver | `+252610000002` |
| Admin | `+252610000003` |

## Future endpoint groups

Future iterations should add routes for passes, schedules, stops, payment initiation, payment webhooks, trip start and end, incident reports, maintenance logs, Odoo sync jobs, reports, notifications, and administrative CRUD screens.
