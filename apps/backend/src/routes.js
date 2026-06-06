import { store, publicUser } from './data.js';
import { hasRole, signToken, verifyToken } from './security.js';

// JSON responses always use a stable envelope for clients and automated tests.
export function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(payload));
}

// Request bodies are capped to prevent memory abuse before a reverse proxy is configured.
export async function readJson(request, maxBytes = 1048576) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxBytes) throw new Error('Request body too large');
    chunks.push(chunk);
  }
  if (chunks.length === 0) return {};
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

// Authentication extracts a bearer token and attaches the matching active user.
export function authenticate(request) {
  const header = request.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  const claims = verifyToken(token);
  return store.users.find((user) => user.id === claims?.sub && user.status === 'active') || null;
}

// Route handlers implement the initial DFD processes with explicit authorization checks.
export async function handleRoute(request, response) {
  const url = new URL(request.url, 'http://localhost');
  const user = authenticate(request);

  if (request.method === 'GET' && url.pathname === '/health') {
    return sendJson(response, 200, { success: true, data: { service: 'rajo-backend', status: 'healthy' } });
  }

  if (request.method === 'POST' && url.pathname === '/api/v1/auth/login') {
    const body = await readJson(request);
    const found = store.users.find((item) => item.phone === body.phone && item.status === 'active');
    if (!found) return sendJson(response, 401, { success: false, message: 'Invalid login request.' });
    const token = signToken({ sub: found.id, role: found.role, issuedAt: new Date().toISOString() });
    return sendJson(response, 200, { success: true, data: { accessToken: token, user: publicUser(found) } });
  }

  if (request.method === 'GET' && url.pathname === '/api/v1/routes') {
    return sendJson(response, 200, { success: true, data: store.routes.filter((route) => route.status === 'active') });
  }

  if (request.method === 'GET' && url.pathname === '/api/v1/tracking/live') {
    const data = store.vehicles.map((vehicle) => ({ vehicleId: vehicle.id, routeId: vehicle.routeId, latitude: 2.0371, longitude: 45.3453, speed: 28, status: vehicle.status }));
    return sendJson(response, 200, { success: true, data });
  }

  if (request.method === 'POST' && url.pathname === '/api/v1/tickets') {
    if (!hasRole(user, ['passenger', 'admin'])) return sendJson(response, 403, { success: false, message: 'Ticket purchase is restricted.' });
    const body = await readJson(request);
    const route = store.routes.find((item) => item.id === body.routeId && item.status === 'active');
    if (!route) return sendJson(response, 404, { success: false, message: 'Route not found.' });
    const ticket = { id: `ticket-${store.tickets.length + 1}`, passengerId: user.id, routeId: route.id, ticketType: body.ticketType || 'single', fare: route.baseFare, status: 'active', qrCode: `RAJO-${Date.now()}` };
    store.tickets.push(ticket);
    return sendJson(response, 201, { success: true, data: ticket });
  }

  if (request.method === 'POST' && url.pathname === '/api/v1/tickets/validate') {
    if (!hasRole(user, ['driver', 'admin'])) return sendJson(response, 403, { success: false, message: 'Ticket validation is restricted.' });
    const body = await readJson(request);
    const ticket = store.tickets.find((item) => item.qrCode === body.qrCode && item.status === 'active');
    if (!ticket) return sendJson(response, 404, { success: false, message: 'Ticket not valid.' });
    ticket.status = 'used';
    return sendJson(response, 200, { success: true, data: { ticketId: ticket.id, status: ticket.status } });
  }

  if (request.method === 'GET' && url.pathname === '/api/v1/admin/dashboard') {
    if (!hasRole(user, ['admin'])) return sendJson(response, 403, { success: false, message: 'Admin access is required.' });
    return sendJson(response, 200, { success: true, data: { users: store.users.length, routes: store.routes.length, vehicles: store.vehicles.length, trips: store.trips.length, revenue: store.tickets.reduce((sum, ticket) => sum + ticket.fare, 0) } });
  }

  return sendJson(response, 404, { success: false, message: 'Endpoint not found.' });
}
