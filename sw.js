// Oyun internetsiz də açılsın: əvvəl şəbəkə (yeniləmə dərhal gəlir), alınmasa yaddaş
const C = 'taley-5', F = ['./', 'index.html', 'style.css', 'config.js', 'app.js', 'data.js', 'en.js', 'engine.js', 'sound.js', 'battle.js', 'net.js', 'ui.js', 'fight.js', 'city.js', 'live.js', 'peer.js', 'towns.json', 'world.json', 'eras.json', 'manifest.webmanifest', 'icons/icon-192.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('taley-') && x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return; const own = u.origin === location.origin, lib = /(^|\.)(gstatic|googleapis)\.com$/.test(u.hostname) && /fonts|firebasejs/.test(u.href); if (!own && !lib) return;
  const put = x => { if (x.ok) { const y = x.clone(); e.waitUntil(caches.open(C).then(c => c.put(r, y))); } return x; };
  if (lib) { e.respondWith(caches.match(r).then(m => m || fetch(r).then(put))); return; }
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(put).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
