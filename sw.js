const CACHE_NAME = "agroverse-shell-v7";
const APP_FILES = [
  "./",
  "./index.html",
  "./crops.html",
  "./knowledge.html",
  "./tools.html",
  "./weather.html",
  "./news.html",
  "./community.html",
  "./marketplace.html",
  "./research.html",
  "./ai-assistant.html",
  "./academy.html",
  "./business.html",
  "./schemes.html",
  "./encyclopedia.html",
  "./disease-library.html",
  "./market-prices.html",
  "./machinery.html",
  "./soil-health.html",
  "./farming-calendar.html",
  "./bharat-agri-lab.html",
  "./organic-farming.html",
  "./animal-health.html",
  "./farm-dashboard.html",
  "./account.html",
  "./privacy.html",
  "./admin.html",
  "./manifest.json",
  "./assets/agroverse-icon.svg",
  "./assets/quick-nav.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith("agroverse-") && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  // Keep live API requests online; never cache potentially stale market/weather data.
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () =>
          (await caches.match(request)) ||
          (await caches.match("./index.html"))
        )
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
