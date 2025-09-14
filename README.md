# Reward Tracker (PWA)

This is a mobile-first Progressive Web App. Deploy via GitHub Pages.

## Quick Deploy
1. Create a new public repo (e.g., `Reward_Tracker`).
2. Upload everything in this folder to the repo root.
3. Repo → **Settings → Pages** → Source: `main` /root.
4. Open: `https://<your-username>.github.io/<repo-name>/`
5. On iPhone Safari: Share → **Add to Home Screen**.

## Notes
- `index.html` is mobile-optimized and registers `sw.js`.
- `manifest.webmanifest` sets icons and standalone display.
- Service Worker precaches `index.html` and icons for offline.
- If you change filenames, update `sw.js` and `manifest.webmanifest` accordingly.
