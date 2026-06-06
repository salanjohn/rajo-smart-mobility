# Application Documentation

## Customer mobile app

The customer app is located in `apps/customer_app` and is scoped for Android and iOS. It starts with a Flutter shell that documents passenger registration, route search, live vehicle tracking, ticket and pass purchase, QR ticket display, payment history, notifications, and profile management.

## Driver mobile app

The driver app is located in `apps/driver_app` and is scoped for Android only. It starts with a Flutter shell that documents login, assigned route viewing, trip start and end, QR ticket validation, incident reporting, fuel logging, and maintenance logging.

## Admin dashboard

The admin dashboard is located in `apps/admin-dashboard`. It starts with a React web interface for route, fleet, driver, ticket, reporting, payment, Odoo, notification, and GPS integration operations.

## Platform generation notes

The repository includes Flutter source and platform marker directories. Native Android and iOS files should be generated with the Flutter SDK in each mobile app directory when the build host has Flutter installed.
