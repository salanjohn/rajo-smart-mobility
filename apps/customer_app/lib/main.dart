import 'package:flutter/material.dart';

import 'core/security_config.dart';

/// The app starts with a small, secure-by-default customer journey shell.
void main() {
  runApp(const RajoCustomerApp());
}

/// RajoCustomerApp owns global theme and navigation for Android and iOS passengers.
class RajoCustomerApp extends StatelessWidget {
  /// A const constructor keeps the root widget immutable.
  const RajoCustomerApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Rajo Smart Mobility',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF0A2E6F)),
        useMaterial3: true,
      ),
      home: const CustomerHomeScreen(),
    );
  }
}

/// CustomerHomeScreen maps the requested passenger features into first-release cards.
class CustomerHomeScreen extends StatelessWidget {
  /// A const constructor avoids unnecessary rebuild allocations.
  const CustomerHomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final features = <String>[
      'Register or login with secure bearer tokens',
      'Search routes and schedules by origin and destination',
      'Track active vehicles and estimated arrival times',
      'Buy tickets and passes through mobile money providers',
      'Show QR tickets, payment history, and notifications',
    ];

    return Scaffold(
      appBar: AppBar(title: const Text('Rajo Customer')),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.all(20),
          children: [
            const Text(
              'Smarter journeys, better future',
              style: TextStyle(fontSize: 28, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 8),
            Text('API endpoint: ${SecurityConfig.apiBaseUrl}'),
            const SizedBox(height: 20),
            for (final feature in features)
              Card(
                child: ListTile(
                  leading: const Icon(Icons.verified_user_outlined),
                  title: Text(feature),
                ),
              ),
          ],
        ),
      ),
    );
  }
}
