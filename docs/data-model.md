# Data Model Documentation

## Core entities

| Entity | Purpose |
| --- | --- |
| User | Stores shared identity fields and role assignment |
| Passenger | Extends user identity with wallet, loyalty, and passenger preferences |
| Driver | Extends user identity with license and verification information |
| Admin | Extends user identity with administrative department and privileges |
| Route | Stores origin, destination, distance, fare, and route status |
| Stop | Stores ordered stops and coordinates for a route |
| Vehicle | Stores plate, capacity, model, assignment, and maintenance state |
| Trip | Stores route, vehicle, driver, start time, end time, and trip status |
| Ticket | Stores booking, route, QR code, ticket type, validity, and status |
| Payment | Stores amount, method, provider, transaction reference, and status |
| GPS location | Stores vehicle position, speed, heading, and recorded time |
| Odoo transaction | Stores synchronization status and external ERP record identifiers |

## Initial seeded entities

The first backend seed includes three users, two routes, two vehicles, one scheduled trip, and empty ticket, payment, and notification collections.

## Database direction

The production database should use PostgreSQL with UUID primary keys, foreign-key constraints, audit columns, soft-delete fields where required, and carefully indexed route, ticket, payment, and GPS tables.
