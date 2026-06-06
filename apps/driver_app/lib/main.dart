import 'package:flutter/material.dart';

import 'core/security_config.dart';

/// The driver application is intentionally scoped to Android for the first release.
void main() {
  runApp(const RajoDriverApp());
}

/// RajoDriverApp owns the driver-focused route, trip, and validation experience.
class RajoDriverApp extends StatelessWidget {
  /// A const constructor keeps the root widget stable.
  const RajoDriverApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Rajo Driver',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF159947)),
        useMaterial3: true,
      ),
      home: const DriverHomeScreen(),
    );
  }
}

/// DriverHomeScreen exposes the operational tasks shown in the system diagrams.
class DriverHomeScreen extends StatelessWidget {
  /// A const constructor keeps widget creation predictable.
  const DriverHomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final actions = <String>[
      'Login with driver role authorization',
      'View assigned route, schedule, and passenger list',
      'Start and end trips with server-side audit logs',
      'Scan and validate passenger QR tickets',
      'Report incidents, fuel usage, and maintenance logs',
    ];

    return Scaffold(
      appBar: AppBar(title: const Text('Rajo Driver')),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.all(20),
          children: [
            const Text(
              'Driver operations',
              style: TextStyle(fontSize: 28, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            Text('Required role: ${DriverSecurityConfig.requiredRole}'),
            const SizedBox(height: 20),
            for (final action in actions)
              Card(
                child: ListTile(
                  leading: const Icon(Icons.qr_code_scanner),
                  title: Text(action),
                ),
              ),
          ],
        ),
      ),
    );
  }
}
