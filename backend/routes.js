const express = require('express');
const auth = require('./auth');
const { getGoogleQuota, getOneDriveQuota } = require('./provider-api');

const router = express.Router();

function providerRecord(id, label, authProvider, req) {
  const connection = auth.getConnectionStatus(authProvider, req);
  return {
    id,
    label,
    configured: connection.configured,
    connected: connection.connected,
    status: connection.status
  };
}

async function loadQuota(id, label, authProvider, req, fetchQuota) {
  const provider = providerRecord(id, label, authProvider, req);
  if (provider.status !== 'connected') return provider;

  try {
    return {
      ...provider,
      quota: await fetchQuota(req),
      updatedAt: new Date().toISOString()
    };
  } catch (error) {
    console.error(`${label} storage refresh failed: ${error.message}`);
    return {
      ...provider,
      status: 'error',
      message: `${label} storage could not be refreshed. Reconnect or try again.`,
      updatedAt: new Date().toISOString()
    };
  }
}

router.get('/storage', async (req, res) => {
  const [googleDrive, oneDrive] = await Promise.all([
    loadQuota('googleDrive', 'Google', 'google', req, getGoogleQuota),
    loadQuota('oneDrive', 'OneDrive', 'microsoft', req, getOneDriveQuota)
  ]);
  const googlePhotos = {
    id: 'googlePhotos',
    label: 'Google Photos',
    configured: googleDrive.configured,
    connected: googleDrive.connected,
    status: googleDrive.connected ? 'shared' : googleDrive.status,
    message: 'Google Photos shares Google Account storage with Drive and Gmail. The public Photos API cannot report a complete Photos-only storage total.'
  };
  const iCloud = {
    id: 'icloud',
    label: 'iCloud',
    configured: false,
    connected: false,
    status: 'unsupported',
    message: "Apple does not provide a public API for third-party apps to inspect a user's overall iCloud Drive storage."
  };

  res.set('Cache-Control', 'no-store');
  res.json({
    mode: 'live',
    refreshedAt: new Date().toISOString(),
    providers: [googleDrive, googlePhotos, oneDrive, iCloud]
  });
});

router.post('/providers/:provider/disconnect', (req, res) => {
  const authProvider = {
    google: 'google',
    googleDrive: 'google',
    googlePhotos: 'google',
    microsoft: 'microsoft',
    oneDrive: 'microsoft'
  }[req.params.provider];
  if (!authProvider) return res.status(400).json({ error: 'unsupported_provider' });
  if (req.session.providerTokens) delete req.session.providerTokens[authProvider];
  res.json({ disconnected: true });
});

module.exports = router;
