# SPL 2027 PWA deployment package

## Files to place at the repository root
- `index.html` (PWA-enabled SPL build based on V10.7)
- `manifest.webmanifest`
- `sw.js`
- `icons/spl-192.png`
- `icons/spl-512.png`

## GitHub deployment
1. Keep a backup of the current production `index.html`.
2. In the `vishalmohite10-cloud/spl-2027-scorer` repository, upload/replace `index.html` and add the manifest, service worker and `icons` folder at the repository root.
3. Commit to a test branch first, not directly to `main`.
4. Let Vercel create a Preview Deployment.
5. Test the preview URL on Android Chrome, iPhone Safari and Windows Edge.
6. Merge to `main` only after the test passes.

## Important live-score design
The service worker is deliberately network-only. It does not cache the HTML or live score data. Firebase remains the source of truth, and an offline navigation displays an offline message rather than stale scores.

## Installation
- Android Chrome: open the HTTPS deployment URL, browser menu > Install app (or Add to Home screen).
- iPhone/iPad Safari: open URL > Share > Add to Home Screen; enable Open as Web App if shown.
- Windows Edge: open URL > Apps > Install this site as an app.

No Google, Apple or Microsoft account is required just to install the PWA. Existing SPL scorer/admin authentication remains unchanged.
