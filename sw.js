// A helper that keeps a copy of the page on the phone so it opens with no internet.
const CACHE = "calm-canvas-v4";

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(["./", "index.html", "manifest.json", "art.js", "mood.js", "config.js"]);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.filter(function (n) { return n !== CACHE; }).map(function (n) { return caches.delete(n); }));
    }).then(function () { return self.clients.claim(); })
  );
});

// Internet first, so your newest edits always show. If there is no internet, use the saved copy.
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  const key = url.origin + url.pathname;
  event.respondWith(
    fetch(event.request)
      .then(function (response) {
        const copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(key, copy); });
        return response;
      })
      .catch(function () {
        if (event.request.mode === "navigate") {
          return caches.match("index.html").then(function (saved) {
            return saved || caches.match("./");
          });
        }
        return caches.match(key);
      })
  );
});
