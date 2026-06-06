/// DriverSecurityConfig centralizes driver-only security behavior.
class DriverSecurityConfig {
  /// The API base URL must be pinned to an HTTPS endpoint in production builds.
  static const String apiBaseUrl = String.fromEnvironment(
    'API_BASE_URL',
    defaultValue: 'http://localhost:3000/api/v1',
  );

  /// Driver access requires role-based authorization on every protected request.
  static const String requiredRole = 'driver';

  /// QR validation should fail closed if the device cannot reach the backend.
  static const bool failClosedTicketValidation = true;
}
