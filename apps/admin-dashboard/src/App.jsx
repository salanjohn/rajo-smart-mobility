import { Bus, MapPinned, ShieldCheck, TicketCheck, UsersRound } from 'lucide-react';

// Static dashboard data mirrors the seeded backend and gives administrators a usable first screen.
const metrics = [
  { label: 'Active Routes', value: '2', detail: 'Route A and Route B ready for scheduling', icon: MapPinned },
  { label: 'Fleet Vehicles', value: '2', detail: 'Vehicles assigned to operational routes', icon: Bus },
  { label: 'Users', value: '3', detail: 'Passenger, driver, and admin roles seeded', icon: UsersRound },
  { label: 'Ticket Controls', value: 'QR', detail: 'Driver validation flow is protected by role checks', icon: TicketCheck }
];

// The control list documents the first admin capabilities requested in the diagrams.
const controls = [
  'Manage routes, stops, schedules, and fares',
  'Manage vehicles, GPS devices, assignments, and maintenance state',
  'Manage drivers, licenses, documents, and incident reports',
  'Review payments, ticket revenue, trip performance, and audit events',
  'Configure Odoo, mobile money, notification, and GPS integrations'
];

export function App() {
  return (
    <main className="dashboard-shell">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Rajo Smart Mobility</p>
          <h1>Secure operations dashboard</h1>
          <p className="hero-copy">
            Monitor routes, vehicles, drivers, tickets, payments, reports, and integrations from one web portal.
          </p>
        </div>
        <div className="security-pill">
          <ShieldCheck aria-hidden="true" />
          <span>RBAC and audit-ready foundation</span>
        </div>
      </section>

      <section className="metric-grid" aria-label="Operational metrics">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <article className="metric-card" key={metric.label}>
              <Icon aria-hidden="true" />
              <p>{metric.label}</p>
              <strong>{metric.value}</strong>
              <span>{metric.detail}</span>
            </article>
          );
        })}
      </section>

      <section className="panel-grid">
        <article className="panel">
          <h2>Administrative modules</h2>
          <ul>
            {controls.map((control) => (
              <li key={control}>{control}</li>
            ))}
          </ul>
        </article>
        <article className="panel panel-accent">
          <h2>Security posture</h2>
          <p>
            The backend starter applies security headers, rate limiting, signed bearer tokens, role-based access checks, and stable JSON response envelopes.
          </p>
        </article>
      </section>
    </main>
  );
}
