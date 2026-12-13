/* LurkD service worker: network only, no cache.
   It exists so the browser can offer Add to Home screen.
   It never stores a response, so the game is always the current build. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var u;
  try { u = new URL(req.url); } catch (err) { return; }
  if (u.origin !== self.location.origin) return;   /* tiles and relays are untouched */
  e.respondWith(fetch(req));
});
