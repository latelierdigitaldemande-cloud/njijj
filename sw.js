/* ═══════════════════════════════════════════════════
   SERVICE WORKER — L'Artisanale FastFood
   Met en cache tous les fichiers au premier chargement
   Le site fonctionne hors ligne après la première visite
═══════════════════════════════════════════════════ */

const CACHE_NAME = 'lartisanale-v1';

const FILES_TO_CACHE = [
  './splash.html',
  './index.html',
  './products.html',
  './app.js',
  './style.css',
  './manifest.json',
  'https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap'
];

/* ── INSTALL — met tout en cache ── */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

/* ── ACTIVATE — supprime les anciens caches ── */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

/* ── FETCH — sert depuis le cache, sinon réseau ── */
self.addEventListener('fetch', event => {
  // Ne pas intercepter les requêtes externes (Unsplash, WhatsApp, etc.)
  const url = new URL(event.request.url);
  const isLocal = url.origin === self.location.origin || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';

  if (!isLocal) return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        // Mettre en cache les nouvelles ressources locales
        if (response && response.status === 200 && event.request.method === 'GET') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => {
        // Hors ligne et pas en cache — retourner splash comme fallback
        if (event.request.destination === 'document') {
          return caches.match('./splash.html');
        }
      });
    })
  );
});
