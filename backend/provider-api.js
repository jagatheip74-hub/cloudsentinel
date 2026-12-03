const { getAccessToken } = require('./auth');

async function fetchResponse(url, accessToken, providerName) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    return await fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
      signal: controller.signal
    });
  } catch (error) {
    if (error.name === 'AbortError') throw new Error(`${providerName} API request timed out`);
    throw new Error(`${providerName} API request failed`);
  } finally {
    clearTimeout(timeout);
  }
}

async function readJson(response, providerName) {
  let body;
  try {
    body = await response.json();
  } catch {
    throw new Error(`${providerName} returned an invalid API response`);
  }
  if (!response.ok) {
    const code = body && body.error && (body.error.code || body.error.status) || response.status;
    throw new Error(`${providerName} API returned ${response.status} (${code})`);
  }
  return body;
}

async function getProviderJson(providerId, req, url, providerName) {
  let accessToken = await getAccessToken(providerId, req);
  let response = await fetchResponse(url, accessToken, providerName);
  if (response.status === 401) {
    accessToken = await getAccessToken(providerId, req, true);
    response = await fetchResponse(url, accessToken, providerName);
  }
  return readJson(response, providerName);
}

function bytes(value, label, optional = false) {
  if ((value === undefined || value === null || value === '') && optional) return null;
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed < 0) {
    throw new Error(`Provider returned an invalid ${label} value`);
  }
  return parsed;
}

async function getGoogleQuota(req) {
  const fields = encodeURIComponent('storageQuota');
  const response = await getProviderJson(
    'google',
    req,
    `https://www.googleapis.com/drive/v3/about?fields=${fields}`,
    'Google'
  );
  const quota = response.storageQuota;
  if (!quota) throw new Error('Google did not return storage quota information');
  return {
    totalBytes: bytes(quota.limit, 'total storage', true),
    usedBytes: bytes(quota.usage, 'used storage'),
    driveUsageBytes: bytes(quota.usageInDrive, 'Drive usage', true),
    driveTrashBytes: bytes(quota.usageInDriveTrash, 'Drive trash usage', true)
  };
}

async function getOneDriveQuota(req) {
  const response = await getProviderJson(
    'microsoft',
    req,
    'https://graph.microsoft.com/v1.0/me/drive?$select=quota',
    'Microsoft Graph'
  );
  const quota = response.quota;
  if (!quota) throw new Error('Microsoft Graph did not return OneDrive quota information');
  return {
    totalBytes: bytes(quota.total, 'total storage', true),
    usedBytes: bytes(quota.used, 'used storage'),
    availableBytes: bytes(quota.remaining, 'remaining storage', true)
  };
}

module.exports = { getGoogleQuota, getOneDriveQuota };
