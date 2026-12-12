const CACHE_NAME = 'tom-e-grau-v7';
const ASSETS = new Array(
  './',
  './index.html',
  './manifest.json',
  './icon.png',
  './fundo.mp3',
  './bee.mp3'
);

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
