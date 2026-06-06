// This in-memory seed store documents the first domain model before a database is connected.
export const store = {
  users: [
    { id: 'usr-passenger-1', name: 'Abdi Passenger', phone: '+252610000001', role: 'passenger', status: 'active' },
    { id: 'usr-driver-1', name: 'Ahmed Driver', phone: '+252610000002', role: 'driver', status: 'active' },
    { id: 'usr-admin-1', name: 'Rajo Admin', phone: '+252610000003', role: 'admin', status: 'active' }
  ],
  routes: [
    { id: 'route-a', name: 'Route A', origin: 'Bakara Market', destination: 'Ex-Control Airport', distanceKm: 15.2, baseFare: 0.5, status: 'active' },
    { id: 'route-b', name: 'Route B', origin: 'KM4 Terminal', destination: 'Fagax', distanceKm: 12.8, baseFare: 0.5, status: 'active' }
  ],
  vehicles: [
    { id: 'veh-1', plateNumber: 'RAJO-01', model: 'Toyota Hiace', capacity: 15, status: 'active', routeId: 'route-a' },
    { id: 'veh-2', plateNumber: 'RAJO-02', model: 'Yutong Bus', capacity: 45, status: 'active', routeId: 'route-b' }
  ],
  trips: [
    { id: 'trip-1', routeId: 'route-a', vehicleId: 'veh-1', driverId: 'usr-driver-1', status: 'scheduled', passengers: 0 }
  ],
  payments: [],
  tickets: [],
  notifications: []
};

// Public summaries avoid returning sensitive fields once real authentication data is added.
export function publicUser(user) {
  return { id: user.id, name: user.name, phone: user.phone, role: user.role, status: user.status };
}
