import crypto from 'node:crypto';
import { config } from './config.js';

// Security headers reduce browser attack surface for API clients and the admin dashboard.
export function applySecurityHeaders(response) {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('X-Frame-Options', 'DENY');
  response.setHeader('Referrer-Policy', 'no-referrer');
  response.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  response.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'");
  response.setHeader('Access-Control-Allow-Origin', config.allowedOrigin);
  response.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Authorization,Content-Type,Idempotency-Key');
}

// A tiny fixed-window limiter protects the starter API without external dependencies.
export function createRateLimiter(limitPerMinute = config.rateLimitPerMinute) {
  const buckets = new Map();
  return function rateLimit(ipAddress) {
    const minute = Math.floor(Date.now() / 60000);
    const key = `${ipAddress}:${minute}`;
    const count = (buckets.get(key) || 0) + 1;
    buckets.set(key, count);
    return count <= limitPerMinute;
  };
}

// Tokens are signed with HMAC so tampering is detected before role checks are evaluated.
export function signToken(payload, secret = config.tokenSecret) {
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto.createHmac('sha256', secret).update(body).digest('base64url');
  return `${body}.${signature}`;
}

// Verification uses timing-safe comparison to avoid leaking signature validity information.
export function verifyToken(token, secret = config.tokenSecret) {
  if (!token || !token.includes('.')) return null;
  const [body, signature] = token.split('.');
  const expected = crypto.createHmac('sha256', secret).update(body).digest('base64url');
  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (signatureBuffer.length !== expectedBuffer.length) return null;
  if (!crypto.timingSafeEqual(signatureBuffer, expectedBuffer)) return null;
  return JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
}

// Role matching is centralized so each route can declare its authorization policy clearly.
export function hasRole(user, allowedRoles) {
  return Boolean(user && allowedRoles.includes(user.role));
}
