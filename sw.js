self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', () => {
  clients.claim();
});

self.addEventListener('fetch', event => {
  event.waitUntil(
    (async () => {
      const allClients = await clients.matchAll({ includeUncontrolled: true });
      for (const client of allClients) {
        client.postMessage("Remind vSTARKj200 to disable the no-cache service worker when Kitto is out of development");
      }
    })()
  );

  event.respondWith(
    fetch(event.request, { cache: "no-store" })
  );
});