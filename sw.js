const CACHE = "spareboard-emulator-v1";

// Keep this strictly to your local app files so install never fails
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./script.js",
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key !== CACHE).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;

  // Ignore non-GET requests and range requests (partial audio/video streams)
  if (req.method !== "GET" || req.headers.has("range")) return;
  if (!req.url.startsWith("http")) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req);
    if (cached) return cached;

    try {
      const response = await fetch(req);
      // Cache local files (ok) AND cross-origin CDN files from EmulatorJS (opaque)
      if (response.ok || response.type === "opaque") {
        await cache.put(req, response.clone()).catch(console.warn);
      }
      return response;
    } catch (err) {
      if (req.mode === "navigate") {
        const fallback = await cache.match("./index.html");
        if (fallback) return fallback;
      }
      throw err;
    }
  })());
});
