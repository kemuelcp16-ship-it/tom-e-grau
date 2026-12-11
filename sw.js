const CACHE_NAME = 'tom-e-grau-v5';
const ASSETS = new Array(
  '/tom-e-grau/',
  '/tom-e-grau/index.html',
  '/tom-e-grau/manifest.json',
  '/tom-e-grau/icon.png',
  '/tom-e-grau/fundo.mp3',
  '/tom-e-grau/bee.mp3'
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
