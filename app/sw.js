const CACHE_NAME = "zag4-app-v6";
const APP_SHELL = ["/app/", "/app/index.html", "/app/app.js", "/app/manifest.json", "/assets/css/zag4.css", "/assets/zag4-icon.svg", "/assets/zag4-icon-192.png", "/assets/zag4-icon-512.png", "/assets/zag4-logo-dark.svg"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))));
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then(cached => {
    const network = fetch(event.request).then(response => {
      if (response.ok || response.type === "opaque") {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => cached || caches.match("/app/"));
    return cached || network;
  }));
});
