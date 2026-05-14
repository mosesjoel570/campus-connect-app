const CACHE_NAME = "campus-connect-v2";
const STATIC_CACHE = "campus-connect-static-v2";
const DYNAMIC_CACHE = "campus-connect-dynamic-v2";

const urlsToCache = [
  "index.html",
  "style.css",
  "script.js",
  "manifest.json"
];

// Install event - cache static assets
self.addEventListener("install", event => {
  console.log("Service Worker installing...");
  event.waitUntil(
    Promise.all([
      caches.open(STATIC_CACHE).then(cache => {
        console.log("Caching static assets");
        return cache.addAll(urlsToCache);
      }),
      caches.open(CACHE_NAME).then(cache => {
        return cache.addAll(urlsToCache);
      })
    ]).then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener("activate", event => {
  console.log("Service Worker activating...");
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE && cacheName !== CACHE_NAME) {
            console.log("Deleting old cache:", cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch event - network first for dynamic content, cache first for static
self.addEventListener("fetch", event => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== "GET") {
    return;
  }

  // Network first for HTML and API calls
  if (url.pathname === "/" || url.pathname.endsWith(".html")) {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (!response || response.status !== 200 || response.type === "error") {
            return response;
          }
          const responseToCache = response.clone();
          caches.open(DYNAMIC_CACHE).then(cache => {
            cache.put(request, responseToCache);
          });
          return response;
        })
        .catch(() => {
          return caches.match(request).then(response => {
            return response || caches.match("index.html");
          });
        })
    );
  } else {
    // Cache first for static assets
    event.respondWith(
      caches.match(request)
        .then(response => {
          if (response) {
            return response;
          }
          return fetch(request)
            .then(response => {
              if (!response || response.status !== 200) {
                return response;
              }
              const responseToCache = response.clone();
              caches.open(DYNAMIC_CACHE).then(cache => {
                cache.put(request, responseToCache);
              });
              return response;
            })
            .catch(error => {
              console.log("Fetch failed:", error);
              // You could return a fallback page here
              return new Response("Network request failed", {
                status: 503,
                statusText: "Service Unavailable",
                headers: new Headers({
                  "Content-Type": "text/plain"
                })
              });
            });
        })
    );
  }
});

// Message event - for manual cache updates
self.addEventListener("message", event => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});