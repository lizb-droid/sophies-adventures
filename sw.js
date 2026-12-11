// Sophie's Adventures offline helper: keeps the game on the device after the first visit.
// Same-site files are served from the saved copy and refreshed in the background, so new versions
// arrive on the next visit. Anything from another site (like the leaderboard) always goes to the network.
const CACHE = 'sophie-v4';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'fonts/pixelify.woff2', 'fonts/nunito.woff2',
  'icons/icon-16.png', 'icons/icon-32.png', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  // the intro film streams straight from the network (video needs partial loading, which a saved copy can't do)
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin || /\.mp4$/.test(new URL(req.url).pathname)) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    const fresh = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || fresh;
  }));
});
