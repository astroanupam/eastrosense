// ASTROSENSE (browser edition) works offline: this keeps the app's files in the cache "astrosense-7b83d163d88f67a3".
// A new upload changes this file; the browser then fetches the new files and drops the old ones. Your data is never cached here.
const CACHE = "astrosense-7b83d163d88f67a3";
const FILES = ["./","index.html","app.js","app.css","swisseph.wasm","swisseph.data","browser-seed.json","places.json","manifest.webmanifest","icon.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys()
  .then((ks) => Promise.all(ks.filter((k) => k.startsWith("astrosense") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request))));
});
