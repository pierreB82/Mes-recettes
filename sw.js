const CACHE = "recettes-cache-v4";
const FONTS = [
  "./fonts/inter-latin.woff2",
  "./fonts/inter-vietnamese.woff2",
  "./fonts/anton-latin.woff2",
  "./fonts/anton-vietnamese.woff2",
];
const APP_SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icons/hero.webp", ...FONTS];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);

  // Les polices ne changent jamais : cache d'abord, réseau seulement si elles manquent.
  if (url.origin === self.location.origin && url.pathname.includes("/fonts/")) {
    event.respondWith(
      caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        return response;
      }))
    );
    return;
  }

  // Le reste : réseau d'abord (la mise à jour arrive au chargement suivant), cache en secours hors connexion.
  event.respondWith(
    fetch(event.request, { cache: "no-store" })
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match("./index.html")))
  );
});
