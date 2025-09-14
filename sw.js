const CACHE = 'reward-tracker-v1';
const ASSETS = [
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => k !== CACHE && caches.delete(k))))
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (ASSETS.some(p => url.pathname.endsWith(p.replace('./','/')))) {
    event.respondWith(caches.match(event.request));
    return;
  }
  event.respondWith(caches.match(event.request).then(r => r || fetch(event.request)));
});
