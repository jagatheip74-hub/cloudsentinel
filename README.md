# CloudGuard AI

CloudGuard AI is a responsive, standalone frontend preview for a cloud-storage management dashboard. Its dark, mobile-first interface demonstrates multi-provider storage monitoring, large-file review, possible duplicate candidates, a simple forecast, a savings simulator, and a sample-data assistant.

## Run it

Open `index.html` in a modern browser. No build step, account, or dependency installation is required.

## Preview limitations

- Every storage total, file, provider, recommendation, duplicate candidate, and assistant response is illustrative sample data. Provider tabs filter the sample file and duplicate lists; they do not connect to those services.
- Google Drive and OneDrive OAuth/API connections are not configured. The preview does not contact cloud providers or access local/cloud files.
- The forecast is a visual example, not a prediction based on a user's history.
- The simulator only calculates a hypothetical amount. It cannot move or delete files.

## Next steps for a connected product

Before using real accounts, add a backend for OAuth 2.0 authorization-code flows, securely store provider tokens, and request only the minimum API scopes needed. Retrieve and synchronize metadata through the official provider APIs, show sync status and provider errors, and keep file-management actions behind explicit user confirmation. Add a privacy policy, retention controls, and security review before a public launch.
