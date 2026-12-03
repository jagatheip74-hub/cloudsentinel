const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const express = require('express');
const session = require('express-session');

process.env.GOOGLE_CLIENT_ID = 'test-google-client';
process.env.GOOGLE_CLIENT_SECRET = 'mock-secret';
process.env.GOOGLE_REDIRECT_URI = 'http://localhost:3000/auth/google/callback';
process.env.MICROSOFT_CLIENT_ID = 'test-microsoft-client';
process.env.MICROSOFT_CLIENT_SECRET = 'mock-secret';
process.env.MICROSOFT_REDIRECT_URI = 'http://localhost:3000/auth/microsoft/callback';

const auth = require('../backend/auth');
const apiRoutes = require('../backend/routes');
const nativeFetch = global.fetch;
const tokenRequests = [];
let server;
let baseUrl;

before(async () => {
  global.fetch = async (url, options = {}) => {
    const target = String(url);
    if (target === 'https://oauth2.googleapis.com/token') {
      const form = new URLSearchParams(options.body);
      tokenRequests.push(`google:${form.get('grant_type')}`);
      const body = form.get('grant_type') === 'authorization_code'
        ? { access_token: 'google-initial-token', refresh_token: 'google-refresh-token', expires_in: 1 }
        : { access_token: 'google-refreshed-token', expires_in: 3600 };
      return new Response(JSON.stringify(body), { status: 200 });
    }
    if (target === 'https://login.microsoftonline.com/common/oauth2/v2.0/token') {
      const form = new URLSearchParams(options.body);
      tokenRequests.push(`microsoft:${form.get('grant_type')}`);
      return new Response(JSON.stringify({
        access_token: 'microsoft-access-token',
        refresh_token: 'microsoft-refresh-token',
        expires_in: 3600
      }), { status: 200 });
    }
    if (target.startsWith('https://www.googleapis.com/drive/v3/about')) {
      assert.equal(options.headers.Authorization, 'Bearer google-refreshed-token');
      return new Response(JSON.stringify({
        storageQuota: { limit: '2147483648', usage: '1073741824', usageInDrive: '536870912' }
      }), { status: 200 });
    }
    if (target.startsWith('https://graph.microsoft.com/v1.0/me/drive')) {
      assert.equal(options.headers.Authorization, 'Bearer microsoft-access-token');
      return new Response(JSON.stringify({
        quota: { total: 10737418240, used: 3221225472, remaining: 7516192768 }
      }), { status: 200 });
    }
    return nativeFetch(url, options);
  };

  const app = express();
  app.use(session({
    secret: 'integration-test-session-secret-with-more-than-32-characters',
    resave: false,
    saveUninitialized: false
  }));
  app.use('/auth', auth.router);
  app.use('/api', apiRoutes);
  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  global.fetch = nativeFetch;
  if (server) await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});

async function beginSignIn(provider) {
  const response = await nativeFetch(`${baseUrl}/auth/${provider}/start`, { redirect: 'manual' });
  assert.equal(response.status, 302);
  const cookie = response.headers.get('set-cookie').split(';', 1)[0];
  const authorizationUrl = new URL(response.headers.get('location'));
  assert.ok(authorizationUrl.searchParams.get('state'));
  assert.equal(authorizationUrl.searchParams.get('code_challenge_method'), 'S256');
  assert.ok(authorizationUrl.searchParams.get('code_challenge'));
  return { cookie, state: authorizationUrl.searchParams.get('state'), authorizationUrl };
}

async function completeSignIn(provider, { cookie, state }) {
  return nativeFetch(
    `${baseUrl}/auth/${provider}/callback?code=test-code&state=${encodeURIComponent(state)}`,
    { headers: { cookie }, redirect: 'manual' }
  );
}

test('Google OAuth validates state, refreshes tokens, and returns shared quota', async () => {
  const rejectedFlow = await beginSignIn('google');
  const rejectedCallback = await completeSignIn('google', { ...rejectedFlow, state: 'invalid-state' });
  assert.equal(rejectedCallback.status, 400);
  assert.deepEqual(tokenRequests, []);

  const flow = await beginSignIn('google');
  assert.match(flow.authorizationUrl.searchParams.get('scope'), /drive\.metadata\.readonly/);
  const callback = await completeSignIn('google', flow);
  assert.equal(callback.status, 302);

  const storage = await nativeFetch(`${baseUrl}/api/storage`, { headers: { cookie: flow.cookie } }).then((response) => response.json());
  const googleDrive = storage.providers.find((provider) => provider.id === 'googleDrive');
  const googlePhotos = storage.providers.find((provider) => provider.id === 'googlePhotos');
  assert.equal(googleDrive.status, 'connected');
  assert.equal(googleDrive.quota.usedBytes, 1073741824);
  assert.equal(googlePhotos.status, 'shared');
  assert.deepEqual(tokenRequests, ['google:authorization_code', 'google:refresh_token']);

  const disconnected = await nativeFetch(`${baseUrl}/api/providers/google/disconnect`, {
    method: 'POST',
    headers: { cookie: flow.cookie }
  });
  assert.equal(disconnected.status, 200);
  const afterDisconnect = await nativeFetch(`${baseUrl}/api/storage`, { headers: { cookie: flow.cookie } }).then((response) => response.json());
  assert.equal(afterDisconnect.providers.find((provider) => provider.id === 'googleDrive').status, 'disconnected');
});

test('Microsoft OAuth returns OneDrive quota and iCloud stays unsupported', async () => {
  const flow = await beginSignIn('microsoft');
  assert.match(flow.authorizationUrl.searchParams.get('scope'), /Files\.Read/);
  const callback = await completeSignIn('microsoft', flow);
  assert.equal(callback.status, 302);

  const storage = await nativeFetch(`${baseUrl}/api/storage`, { headers: { cookie: flow.cookie } }).then((response) => response.json());
  const oneDrive = storage.providers.find((provider) => provider.id === 'oneDrive');
  const iCloud = storage.providers.find((provider) => provider.id === 'icloud');
  assert.equal(oneDrive.status, 'connected');
  assert.equal(oneDrive.quota.totalBytes, 10737418240);
  assert.equal(oneDrive.quota.availableBytes, 7516192768);
  assert.equal(iCloud.status, 'unsupported');
});
