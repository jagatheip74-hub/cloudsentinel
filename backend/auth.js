const express = require('express');
const { createHash, randomBytes, timingSafeEqual } = require('node:crypto');

const router = express.Router();
const providers = {
  google: {
    name: 'Google',
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    authorizationUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
    tokenUrl: 'https://oauth2.googleapis.com/token',
    redirectUri: process.env.GOOGLE_REDIRECT_URI,
    scopes: ['https://www.googleapis.com/auth/drive.metadata.readonly']
  },
  microsoft: {
    name: 'Microsoft',
    clientId: process.env.MICROSOFT_CLIENT_ID,
    clientSecret: process.env.MICROSOFT_CLIENT_SECRET,
    authorizationUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
    tokenUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/token',
    redirectUri: process.env.MICROSOFT_REDIRECT_URI,
    scopes: ['offline_access', 'Files.Read']
  }
};

function getProvider(providerId) {
  return providers[providerId] || null;
}

function isConfigured(providerId) {
  const provider = getProvider(providerId);
  return Boolean(provider && provider.clientId && provider.clientSecret);
}

function getRedirectUri(providerId) {
  const provider = getProvider(providerId);
  if (!provider) throw new Error('Unsupported identity provider');
  return provider.redirectUri || `http://localhost:${process.env.PORT || 3000}/auth/${providerId}/callback`;
}

function getConnectionStatus(providerId, req) {
  const connected = Boolean(req.session?.providerTokens?.[providerId]?.accessToken);
  return {
    configured: isConfigured(providerId),
    connected,
    status: connected ? 'connected' : isConfigured(providerId) ? 'disconnected' : 'not_configured'
  };
}

async function fetchToken(providerId, parameters) {
  const provider = getProvider(providerId);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  let response;
  try {
    response = await fetch(provider.tokenUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(parameters),
      signal: controller.signal
    });
  } catch (error) {
    if (error.name === 'AbortError') throw new Error(`${provider.name} authorization request timed out`);
    throw new Error(`${provider.name} authorization request failed`);
  } finally {
    clearTimeout(timeout);
  }

  let body;
  try {
    body = await response.json();
  } catch {
    throw new Error(`${provider.name} returned an invalid authorization response`);
  }
  if (!response.ok || !body.access_token) {
    throw new Error(`${provider.name} authorization failed (${response.status})`);
  }
  return body;
}

function saveSession(req) {
  return new Promise((resolve, reject) => {
    req.session.save((error) => error ? reject(error) : resolve());
  });
}

router.get('/:provider/start', (req, res) => {
  const providerId = req.params.provider;
  const provider = getProvider(providerId);
  if (!provider) return res.status(404).send('This cloud provider is not supported.');
  if (!isConfigured(providerId)) {
    return res.status(503).send(`Set ${providerId === 'google' ? 'GOOGLE' : 'MICROSOFT'}_CLIENT_ID and the matching client secret in .env first.`);
  }

  const state = randomBytes(32).toString('hex');
  const verifier = randomBytes(32).toString('base64url');
  const challenge = createHash('sha256').update(verifier).digest('base64url');
  req.session.oauthStates = req.session.oauthStates || {};
  req.session.oauthStates[providerId] = { state, verifier, createdAt: Date.now() };

  const url = new URL(provider.authorizationUrl);
  url.searchParams.set('client_id', provider.clientId);
  url.searchParams.set('redirect_uri', getRedirectUri(providerId));
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('scope', provider.scopes.join(' '));
  url.searchParams.set('state', state);
  url.searchParams.set('code_challenge', challenge);
  url.searchParams.set('code_challenge_method', 'S256');
  if (providerId === 'google') {
    url.searchParams.set('access_type', 'offline');
    url.searchParams.set('prompt', 'consent');
    url.searchParams.set('include_granted_scopes', 'true');
  }
  res.redirect(url.toString());
});

router.get('/:provider/callback', async (req, res) => {
  const providerId = req.params.provider;
  const provider = getProvider(providerId);
  if (!provider) return res.status(404).send('This cloud provider is not supported.');

  const pending = req.session.oauthStates?.[providerId];
  delete req.session.oauthStates?.[providerId];
  const receivedState = typeof req.query.state === 'string' ? req.query.state : '';
  if (!pending || Date.now() - pending.createdAt > 10 * 60 * 1000 ||
      receivedState.length !== pending.state.length ||
      !timingSafeEqual(Buffer.from(receivedState), Buffer.from(pending.state))) {
    return res.status(400).send('The sign-in request could not be verified. Please try connecting again.');
  }
  if (req.query.error) return res.redirect('/?connection=cancelled');
  if (typeof req.query.code !== 'string') return res.status(400).send('The provider did not return an authorization code.');

  try {
    const tokenBody = await fetchToken(providerId, {
      client_id: provider.clientId,
      client_secret: provider.clientSecret,
      grant_type: 'authorization_code',
      code: req.query.code,
      redirect_uri: getRedirectUri(providerId),
      code_verifier: pending.verifier
    });
    req.session.providerTokens = req.session.providerTokens || {};
    const previous = req.session.providerTokens[providerId];
    req.session.providerTokens[providerId] = {
      accessToken: tokenBody.access_token,
      refreshToken: tokenBody.refresh_token || previous?.refreshToken || null,
      expiresAt: Date.now() + Math.max(0, Number(tokenBody.expires_in) || 3600) * 1000
    };
    await saveSession(req);
    return res.redirect(`/?connection=connected&provider=${providerId}`);
  } catch (error) {
    console.error(`${provider.name} OAuth callback failed: ${error.message}`);
    return res.status(502).send(`Could not complete ${provider.name} sign-in. Please try again.`);
  }
});

async function getAccessToken(providerId, req, forceRefresh = false) {
  const connection = req.session?.providerTokens?.[providerId];
  const provider = getProvider(providerId);
  if (!connection || !provider) throw new Error(`${provider?.name || 'Provider'} account is not connected`);
  if (!forceRefresh && connection.expiresAt > Date.now() + 60000) return connection.accessToken;
  if (!connection.refreshToken) throw new Error(`${provider.name} authorization expired; reconnect the account`);

  const tokenBody = await fetchToken(providerId, {
    client_id: provider.clientId,
    client_secret: provider.clientSecret,
    grant_type: 'refresh_token',
    refresh_token: connection.refreshToken
  });
  req.session.providerTokens[providerId] = {
    accessToken: tokenBody.access_token,
    refreshToken: tokenBody.refresh_token || connection.refreshToken,
    expiresAt: Date.now() + Math.max(0, Number(tokenBody.expires_in) || 3600) * 1000
  };
  return req.session.providerTokens[providerId].accessToken;
}

module.exports = { router, getAccessToken, getConnectionStatus, isConfigured };
