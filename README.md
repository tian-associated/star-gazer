# star-gazer

## Gyro Star Atlas

An installable, privacy-friendly star atlas that works without a network connection after first load. It uses device orientation to aim the sky view and has a bundled bright-star catalogue for instant use.

## Run locally

Any static server works. For example: `npx serve .` then open it on an HTTPS-capable phone connection (or `localhost`).

## Offline data strategy

- `data/bright-stars.json` is a small, curated bootstrap catalogue, shipped with the app.
- Larger regional/catalogue packs can be published as GitHub Release assets and imported in the app. Once imported they are stored in IndexedDB and remain offline.
- The app deliberately does not send location, orientation, or observation data to a server.

## Sensors

Most mobile browsers require an explicit user gesture before granting motion/orientation access. Compass accuracy is hardware/browser dependent; use **North calibration** if the view is rotated.

## Use it on an iPhone (no App Store)

1. Open the GitHub Pages URL in **Safari** on the iPhone (not an in-app browser).
2. Tap **Share** → **Add to Home Screen** → **Add**.
3. Open **Star Atlas** from the Home Screen once while connected; it caches the app and bundled catalogue for offline use.

The gyroscope/compass and location permissions are requested only after tapping the respective buttons. GitHub Pages must be enabled with **Settings → Pages → Build and deployment → Source: GitHub Actions** for the deployment workflow to publish the URL.
