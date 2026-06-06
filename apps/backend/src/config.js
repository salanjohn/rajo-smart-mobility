// Centralized configuration keeps secrets and runtime settings away from route logic.
export const config = {
  // The API port is read from the environment so deployments can inject it safely.
  port: Number.parseInt(process.env.PORT || '3000', 10),
  // The allowed origin defaults to a local admin URL and should be changed per environment.
  allowedOrigin: process.env.ALLOWED_ORIGIN || 'http://localhost:5173',
  // The token secret must be replaced in production by a managed secret value.
  tokenSecret: process.env.TOKEN_SECRET || 'change-this-development-secret',
  // The rate limit is intentionally conservative for the starter implementation.
  rateLimitPerMinute: Number.parseInt(process.env.RATE_LIMIT_PER_MINUTE || '120', 10)
};
