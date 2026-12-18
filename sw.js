const CACHE = "spareboard-v4";

const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./script.js",
  "./style.css",
  "./terminal.js",
  "./cas.html",
  "./CAS.js",
  "./gba.html",
  "./loader.html",
  "./offline.html",
  "./CLI/gm-toolkit.html",
  "./CLI/gm-toolkit.js",
  "./CLI/mental.html",
  "./CLI/mental.js"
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

  // Ignore non-GET requests and partial range requests
  if (req.method !== "GET" || req.headers.has("range")) return;
  if (!req.url.startsWith("http")) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req);
    if (cached) return cached;

    try {
      const response = await fetch(req);
      // Caches both local files and cross-origin EmulatorJS / MathJS CDN files
      if (response.ok || response.type === "opaque") {
        await cache.put(req, response.clone()).catch(console.warn);
      }
      return response;
    } catch (err) {
      if (req.mode === "navigate") {
        const offlinePage = await cache.match("./offline.html", { ignoreSearch: true });
        if (offlinePage) return offlinePage;
        const fallback = await cache.match("./index.html", { ignoreSearch: true });
        if (fallback) return fallback;
      }
      throw err;
    }
  })());
});
