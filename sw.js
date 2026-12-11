const CACHE_NAME = 'tom-e-grau-v4';
const ASSETS = new Array('./', './index.html', './manifest.json', './icon.png', './fundo.mp3', './bee.mp3');

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
