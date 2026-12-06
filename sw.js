// A helper that keeps a copy of the page on the phone so it opens with no internet.
const CACHE = "calm-canvas-v2";

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(["./", "index.html", "manifest.json"]);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  // Throw away old saved copies, then take control of open pages.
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
        // No internet. For any page open, hand back the saved page, whatever the link looked like.
        if (event.request.mode === "navigate") {
          return caches.match("index.html").then(function (saved) {
            return saved || caches.match("./");
          });
        }
        return caches.match(key);
      })
  );
});
