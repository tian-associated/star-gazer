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
