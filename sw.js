// Sophie's Adventures offline helper: keeps the game on the device after the first visit.
// The page always loads its newest version when online; other same-site files come from the saved copy
// and refresh in the background. Anything from another site (like the leaderboard) always goes to the network.
const CACHE = 'sophie-v6';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'fonts/pixelify.woff2', 'fonts/nunito.woff2',
  'icons/icon-16.png', 'icons/icon-32.png', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  // the intro film streams straight from the network (video needs partial loading, which a saved copy can't do)
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin || /\.mp4$/.test(new URL(req.url).pathname)) return;
  // the page itself: always try for the newest version first, and use the saved copy only when offline
  if (req.mode === 'navigate') {
    e.respondWith(caches.open(CACHE).then(c => fetch(req).then(r => { if (r.ok) c.put('index.html', r.clone()); return r; })
      .catch(async () => (await c.match(req, { ignoreSearch: true })) || c.match('index.html'))));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c => {
    // a ?v= on the address means a new version of that file: never answer it with an older saved copy
    const hit = await c.match(req, { ignoreSearch: !new URL(req.url).search });
    const fresh = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || fresh;
  }));
});
