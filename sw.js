const CACHE_NAME = "low-tide-cache-v1";
const urlsToCache = [
  "./",
  "./index.html",
  "./logo.png",
  "./manifest.json",
  "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.42.3/dist/umd/supabase.min.js",
  "https://cdn.jsdelivr.net/npm/emailjs-com@3.2.0/dist/email.min.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
