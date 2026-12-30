// Keeps a copy of the app on the phone so it opens without internet.
// Only the app's own files. Money data never goes in here.
const NAME = 'boond-e7eaf580e4', FILES = ["./","index.html","config.js","manifest.webmanifest","icons/192.png","icons/512.png","icons/apple.png","assets/app.js","assets/sound.js","assets/base.css","assets/app.css","assets/fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2","assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2"];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('boond-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r ?? fetch(e.request)));
});
