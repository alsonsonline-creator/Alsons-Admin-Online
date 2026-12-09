// Service worker ng ALSON'S TRADING
// - Sine-save agad ang mga icon at manifest sa phone para instant lumabas sa Install / Add to Home Screen
// - Hindi kino-cache ang app mismo, kaya laging live ang data
// Kapag nagpalit ka ng icon, palitan ang CACHE name (hal. v2) para mag-refresh.
var CACHE = 'alsons-static-v1';
var FILES = [
  'manifest.json',
  'favicon.ico',
  'favicon-32.png',
  'favicon-48.png',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png'
];

self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).catch(function () {})
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  var isStatic = FILES.some(function (f) { return url.pathname.slice(-f.length - 1) === '/' + f; });
  if (!isStatic) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || fetch(req); })
  );
});
