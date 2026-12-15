// INICIA service worker: installable app + basic offline support.
// Strategy: pages = network first (always fresh content), fallback to cached copy;
// static files (/assets, /fonts) = cache first. Never touches API / form / other-origin requests.
const VERSION = "inicia-v2";
const STATIC = `${VERSION}-static`;
const PAGES = `${VERSION}-pages`;

self.addEventListener("install", event => {
  event.waitUntil(caches.open(PAGES).then(cache => cache.add("/")).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys => Promise.all(keys.filter(key => !key.startsWith(VERSION)).map(key => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/.netlify/") || url.pathname.startsWith("/api/")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(PAGES).then(cache => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then(hit => hit || caches.match("/"))),
    );
    return;
  }

  // Cache-first only for files whose name never changes content (hashed build files, fonts).
  // Photos and other assets keep their names when replaced, so they always come from the network.
  const immutable = /-[A-Za-z0-9_-]{8,}\.(js|css)$/.test(url.pathname) || url.pathname.startsWith("/fonts/");
  if (immutable) {
    event.respondWith(
      caches.match(request).then(
        hit =>
          hit ||
          fetch(request).then(response => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(STATIC).then(cache => cache.put(request, copy));
            }
            return response;
          }),
      ),
    );
  }
});
