const CACHE_NAME = "portfolio-cache-v1";

const ASSETS = [
  "/",
  "/index.html",
  "/projects.html",
  "/product.html",
  "/style.css",
  "/app.js",
  "/modal.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response =>
      response || fetch(event.request)
    )
  );
});