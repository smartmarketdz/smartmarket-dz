/* SmartMarket DZ — service worker: network first, cache fallback (works offline) */
const VER = 'smdz-v2';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'hero.webp', 'config.js', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => {
  // cache each file on its own: one missing file must not break the whole install
  e.waitUntil(caches.open(VER).then(c => Promise.allSettled(SHELL.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
async function netFirst(req) {
  const cached = await caches.match(req, { ignoreSearch: true });
  try {
    const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), cached ? 4000 : 20000);
    const res = await fetch(req, { signal: ctl.signal }); clearTimeout(to);
    if (res && res.ok) { const cp = res.clone(); caches.open(VER).then(c => c.put(req, cp)); }
    return res;
  } catch (e) {
    return cached || (req.mode === 'navigate' ? caches.match('index.html') : Response.error());
  }
}
async function swr(req) {
  const c = await caches.open('smdz-fonts'); const hit = await c.match(req);
  const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(() => hit);
  return hit || net;
}
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) { e.respondWith(netFirst(r)); return; }
  if (/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) { e.respondWith(swr(r)); }
});
