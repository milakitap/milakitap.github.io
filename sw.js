// MİLA · çevrimdışı destek ve bildirimler
const KASA = "mila-v2";
const API = "https://script.google.com/macros/s/AKfycbwX6O0V2wrepwOiTo5WlXhefOzldeKqji40E30RcL7Yt-CBSGyz6cHC-fVC7oD073P3GA/exec";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(KASA).then(c => c.addAll(["./", "./index.html"]))); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== KASA).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(KASA).then(c => c.put(e.request, k)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("./"))));
});
self.addEventListener("push", e => {
  e.waitUntil((async () => {
    let b = {baslik: "MİLA", metin: "Akşam tahlili unutma :)"};
    try {
      const c = new AbortController(); setTimeout(() => c.abort(), 6000);
      const r = await fetch(API + "?islem=bildirim", {signal: c.signal}).then(x => x.json());
      if (r && r.ok && r.metin && Date.now() - (r.zaman || 0) < 6 * 3600 * 1000) b = r;
    } catch (err) {}
    await self.registration.showNotification(b.baslik || "MİLA", {body: b.metin, icon: "icon-192.png", badge: "badge-96.png", tag: "mila", renotify: true});
  })());
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({type: "window", includeUncontrolled: true}).then(l => {
    for (const c of l) if ("focus" in c) return c.focus();
    return clients.openWindow("./");
  }));
});
