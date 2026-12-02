const V = "apc-studio-firebase-v19";
const CORE = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "apc-v12-class-filter.js", "apc-v13-f3-integration.js", "apc-v14-home-cards.js", "apc-v15-fix.js", "apc-v16-f3-completion.js", "firebase-config.js", "apc-firebase-access.js", "images/f2-parcours-electronique.png", "images/f2-seconde.jpg", "images/f2-premiere.jpg", "images/f2-terminale.jpg", "images/f3-seconde.jpg", "images/f3-premiere.jpg", "images/f3-terminale.jpg"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(V)
      .then((c) => c.addAll(CORE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((x) => x !== V).map((x) => caches.delete(x))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") {
    return;
  }
  const u = new URL(r.url);
  if (u.hostname.includes("googleapis.com")) {
    return;
  }
  e.respondWith(
    fetch(r)
      .then((res) => {
        if (res.ok && (u.origin === location.origin || /cdn|unpkg/.test(u.hostname))) {
          const cp = res.clone();
          void caches.open(V).then((c) => c.put(r, cp));
        }
        return res;
      })
      .catch(() => caches.match(r).then((m) => m ?? caches.match("index.html"))),
  );
});
