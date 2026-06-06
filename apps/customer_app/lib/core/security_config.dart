/// SecurityConfig centralizes API and token rules for the customer app.
class SecurityConfig {
  /// The API base URL must use HTTPS outside local development.
  static const String apiBaseUrl = String.fromEnvironment(
    'API_BASE_URL',
    defaultValue: 'http://localhost:3000/api/v1',
  );

  /// Short access-token lifetime limits exposure when a device is lost.
  static const Duration accessTokenLifetime = Duration(minutes: 15);

  /// Sensitive payment and ticket data should be stored in platform secure storage.
  static const bool requireSecureStorage = true;
}
