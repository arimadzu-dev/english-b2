// Offline support: the app and its data are cached on first visit.
// Bump VERSION when files change so phones pick up the new version.
const VERSION = "v2";
const CACHE = `english-b2-${VERSION}`;
const SHELL = [
  "./", "index.html", "css/style.css", "manifest.webmanifest",
  "js/main.js", "js/ui.js", "js/store.js", "js/srs.js", "js/data.js", "js/study.js",
  "js/views/dictionary.js", "js/views/word.js", "js/views/train.js", "js/views/review.js",
  "js/views/drills.js", "js/views/grammar.js", "js/views/progress.js",
  "data/core.json", "data/grammar-a.js", "data/grammar-b.js",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png",
];
const LAZY = ["data/dict.json"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => caches.open(CACHE).then((c) => c.addAll(LAZY)).catch(() => {})),
  );
});

// Answer from the cache at once (works offline), then refresh the cached copy
// in the background, so a published update shows up on the next launch.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== location.origin) return;
  event.respondWith(caches.open(CACHE).then(async (cache) => {
    const hit = await cache.match(event.request, { ignoreSearch: true });
    const refresh = fetch(event.request).then((res) => {
      if (res.ok) cache.put(event.request, res.clone());
      return res;
    });
    if (hit) {
      event.waitUntil(refresh.catch(() => {}));
      return hit;
    }
    return refresh;
  }));
});
