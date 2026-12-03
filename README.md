# CloudSentinel

CloudSentinel serves the root CloudGuard AI storage dashboard through an Express backend. The `frontend/` directory remains available as the separate Smart Cloud starter at `/starter/`.

## Run locally

Requirements: Node.js 20+ and npm.

```powershell
npm install
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
npm run dev
```

Open http://localhost:3000. Opening `index.html` directly runs the clearly labeled sample preview; live provider data requires the local server. The dashboard checks quota every 60 seconds and can also be refreshed manually.

Run `npm test` to exercise the OAuth state/PKCE flow, token refresh, provider quota mapping, and disconnect behavior using mocked provider responses.

## Configure provider sign-in

Credentials stay in the local `.env` file. Do not send them in chat or commit them.

### Google Drive and shared Google storage

1. In Google Cloud Console, enable the Google Drive API and create an OAuth 2.0 **Web application** client.
2. Add `http://localhost:3000/auth/google/callback` as an authorized redirect URI.
3. Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env`.

The app requests read-only Drive metadata access and reads the Google Account `storageQuota`. Google reports overall usage shared across Drive, Photos, and Gmail; the exact Photos-only share cannot be determined. The Google Photos public API does not provide complete library-wide storage monitoring. The dashboard therefore reports shared Google quota once and does not count Photos as a second account.

References: [Drive API `about.get`](https://developers.google.com/workspace/drive/api/reference/rest/v3/about) and [Google Photos API updates](https://developers.google.com/photos/support/updates).

### Microsoft OneDrive

1. Register an app in Microsoft Entra ID with a **Web** redirect URI of `http://localhost:3000/auth/microsoft/callback`.
2. Enable delegated `Files.Read` permission and create a client secret.
3. Set `MICROSOFT_CLIENT_ID` and `MICROSOFT_CLIENT_SECRET` in `.env`.

The app reads the signed-in user's OneDrive quota through Microsoft Graph.

Reference: [Microsoft Graph drive resource](https://learn.microsoft.com/en-us/graph/api/resources/drive?view=graph-rest-1.0).

### Session settings

Set `SESSION_SECRET` in `.env` to a random value of at least 32 characters. In local development, the server generates a temporary secret if it is missing, and all sessions are lost when the process restarts. OAuth access and refresh tokens are held server-side in the development session store; they are not sent to dashboard JavaScript.

If you change `PORT`, also update both provider redirect URIs in `.env` and in their respective OAuth app registrations.

## Provider and data limitations

- In live mode, Apple iCloud is shown as unsupported because Apple does not offer a public API for third-party apps to inspect a user's overall iCloud Drive quota. The standalone sample preview still contains fictional values for visual testing.
- Google and Microsoft integrations read quota only. They do not list, download, move, or delete files.
- The file list, duplicate suggestions, breakdown chart, forecast, savings simulator, and storage assistant remain explicitly labeled sample features; they are not based on connected accounts.
- Disconnecting removes the provider token from the current local session. Revoke the app's consent separately in the provider account's security settings.
- The included Express in-memory session store is for local development only. Before production deployment, configure HTTPS, a durable secure session store, encrypted token storage, appropriate OAuth app verification, and operational security controls.

## Server cost assistant preview

The **Server cost assistant** is available in the top tab row immediately to the right of iCloud. It is a sample-only view with fictional AWS, Azure, and Google Cloud instances, usage signals, monthly costs, and recommendations. The example account and 30-day usage window are pre-filled for reference. No server inventory or monitoring APIs are connected, so the analysis button only filters and summarizes the local examples.

Review buttons can record an approval or dismissal in the current page, but they never stop a server, transfer files, or delete resources. A real integration would need owner and dependency checks, schedule and traffic review, backups, verified file checksums, restore tests, cost/egress estimates, and explicit human approval before any change API is called.

## Smart Cloud starter

The `frontend/`, `backend/`, `config/`, `database/`, and `assets/` folders also include the original Smart Cloud server-monitoring starter. Its server metrics and inventory are sample data. MySQL scaffolding is not connected to the APIs.
