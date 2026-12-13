self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', () => {
  clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    alert("Remind vSTARKj200 to disable the no-cach service worker when Kitto is out of development"),
    fetch(event.request, { cache: "no-store" })
  );
});