// MİLA · çevrimdışı destek: siteyi önce internetten dener, olmazsa son kaydedileni açar.
const KASA = "mila-v1";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(KASA).then(c => c.addAll(["./", "./index.html"]))); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== KASA).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(KASA).then(c => c.put(e.request, k)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("./"))));
});
