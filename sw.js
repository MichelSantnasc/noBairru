// noBairru — service worker (PWA).
// v4: inclui os ícones PNG no cache; rede primeiro para páginas (index.html), para a versão nova sempre chegar.
// Arquivos estáticos do próprio app podem ir para o cache; cross-origin fica fora.
const CACHE = 'nobairru-assets-v4';
const CORE = ['./index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Fora do cache: outros domínios (tiles do mapa, CDN, Firebase).
  if (url.origin !== self.location.origin) return;
  // Páginas/navegação: rede primeiro, cache só se a rede falhar.
  if (req.mode === 'navigate' || req.destination === 'document') {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy));
        return res;
      }).catch(() => caches.match(req))
    );
    return;
  }
  // Estáticos do próprio app: cache primeiro, rede como reserva.
  event.respondWith(
    caches.match(req).then((hit) =>
      hit || fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      })
    )
  );
});

// Push em segundo plano: mostra a notificação e abre o app ao tocar.
self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) { data = {}; }
  const title = (data.notification && data.notification.title) || data.title || 'noBairru';
  const body = (data.notification && data.notification.body) || data.body || 'O caminhão de lixo está a caminho.';
  event.waitUntil(
    self.registration.showNotification(title, { body, icon: './icon-192.png', tag: 'nobairru' })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      if (clients.length) return clients[0].focus();
      return self.clients.openWindow('./index.html');
    })
  );
});
