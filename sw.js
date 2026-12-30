// Keeps a copy of the app on the phone so it opens without internet.
// Only the app's own files. Money data never goes in here.
const NAME = 'boond-5555c0b5c6', FILES = ["./","index.html","config.js","manifest.webmanifest","icons/192.png","icons/512.png","icons/apple.png","assets/app.js","assets/sound.js","assets/base.css","assets/app.css","assets/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2","assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
  .then(() => caches.open('boond-prefs')).then(c => c.match('manual')).then(manual => manual ? undefined : self.skipWaiting())));
self.addEventListener('message', e => { if (e.data === 'now') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('boond-') && n !== NAME && n !== 'boond-prefs').map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.url.includes('version.json') || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r ?? fetch(e.request)));
});
// A message from Boond's server
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch { /* show something anyway */ }
  e.waitUntil(Promise.all([self.registration.showNotification(d.title ?? 'Boond', { body: d.body ?? '', icon: 'icons/192.png', badge: 'icons/192.png', tag: 'boond', renotify: true }), d.badge && self.navigator.setAppBadge?.(d.badge).catch(() => {})]));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(w => w[0] ? w[0].focus() : self.clients.openWindow('./'))); });
