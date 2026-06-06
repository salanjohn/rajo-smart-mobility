import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer } from '../src/server.js';
import { signToken, verifyToken, createRateLimiter } from '../src/security.js';

// The helper starts an isolated API server for each integration-style test.
async function withServer(callback) {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  try {
    await callback(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test('signed tokens verify and reject tampering', () => {
  const token = signToken({ sub: 'usr-admin-1', role: 'admin' }, 'test-secret');
  assert.equal(verifyToken(token, 'test-secret').role, 'admin');
  assert.equal(verifyToken(`${token}tampered`, 'test-secret'), null);
});

test('rate limiter blocks requests above the configured limit', () => {
  const limiter = createRateLimiter(1);
  assert.equal(limiter('127.0.0.1'), true);
  assert.equal(limiter('127.0.0.1'), false);
});

test('public routes and security headers are available', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/v1/routes`);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(body.success, true);
    assert.ok(body.data.length >= 1);
  });
});

test('admin dashboard requires an admin token', async () => {
  await withServer(async (baseUrl) => {
    const denied = await fetch(`${baseUrl}/api/v1/admin/dashboard`);
    assert.equal(denied.status, 403);

    const login = await fetch(`${baseUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: '+252610000003' })
    });
    const loginBody = await login.json();
    const allowed = await fetch(`${baseUrl}/api/v1/admin/dashboard`, {
      headers: { Authorization: `Bearer ${loginBody.data.accessToken}` }
    });
    assert.equal(allowed.status, 200);
  });
});
