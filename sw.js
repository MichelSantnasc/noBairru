/* noBairru — service worker
   Cache dos arquivos estáticos do app (ícones, manifesto e helpers) para
   abrir mais rápido nas próximas visitas.
   A PÁGINA (index.html) NÃO entra no cache-first: ela é buscada da rede
   primeiro, sempre. Foi o cache-first da página que manteve os celulares
   presos numa versão antiga do app — as correções publicadas (como a do
   mapa piscando) nunca chegavam ao aparelho, porque o navegador servia
   o index.html guardado. Com rede-primeiro para a página e a troca do
   nome do cache a cada versão, a versão nova entra sozinha.
   Também recebe as notificações PUSH (Firebase Cloud Messaging): o evento
   "push" abaixo é o que mostra o aviso na barra de notificações e na tela
   de bloqueio MESMO COM O APP FECHADO. Tocar na notificação abre o app. */
var CACHE = 'nobairru-assets-v10';
var FILES = [
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
  'hatch-maps.css',
  'map_helpers.js',
  'firebase-messaging-sw.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(FILES.map(function (f) {
        return cache.add(f).catch(function () { /* segue sem este arquivo */ });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  var url;
  try { url = new URL(event.request.url); } catch (e) { return; }
  var isPage = event.request.mode === 'navigate' ||
    url.pathname.endsWith('/') || url.pathname.endsWith('index.html');
  if (isPage) {
    /* Página: rede primeiro (cai para o cache só se estiver offline).
       Nunca servir uma cópia velha da página por cima da versão nova. */
    event.respondWith(
      fetch(event.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
        return res;
      }).catch(function () {
        return caches.match(event.request);
      })
    );
    return;
  }
  if (url.origin !== self.location.origin) return; /* mapa/Firebase: rede direta, sem passar pelo cache */
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      if (cached) return cached;
      return fetch(event.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
        return res;
      });
    })
  );
});

/* ───────── PUSH (FCM) com o app fechado ─────────
   O FCM entrega a mensagem neste evento "push". O payload pode vir em
   payload.notification (título/corpo) e/ou payload.data. Se o receptor
   FCM de fundo (firebase-messaging-sw.js) já tiver mostrado a notificação,
   o navegador pode entregar o push aqui também — o "tag" fixo por evento
   faz a segunda exibição substituir a primeira, sem duplicar. */
self.addEventListener('push', function (event) {
  var title = 'noBairru';
  var body = 'Há um aviso novo da coleta.';
  var tag = 'nobairru-push';
  try {
    var payload = event.data ? event.data.json() : null;
    if (payload) {
      var n = payload.notification || {};
      var d = payload.data || {};
      title = n.title || d.title || title;
      body = n.body || d.body || body;
      if (d.evento === 'saida') tag = 'nobairru-saida';
      if (d.evento === 'perto') tag = 'nobairru-perto';
    }
  } catch (e) {
    try { if (event.data) body = event.data.text() || body; } catch (e2) {}
  }
  var options = {
    body: body,
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    tag: tag,
    vibrate: [180, 80, 180],
    renotify: true,
    data: { url: '../index.html' }
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var target = (event.notification.data && event.notification.data.url) || '../index.html';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].focus) return list[i].focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(target);
    })
  );
});
