const CACHE = 'gyro-star-atlas-v1';
const ASSETS = ['./','index.html','styles.css','app.js','coords.js','manifest.webmanifest','data/bright-stars.json','assets/star-atlas-icon.svg'];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => event.respondWith(caches.match(event.request).then(hit => hit || fetch(event.request))));
