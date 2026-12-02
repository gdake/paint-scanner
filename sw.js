// Service worker: lets Android Chrome install the app, and always revalidates the page and catalogue
// with GitHub Pages (bypassing its 10-minute HTTP cache) so updates show on the next open. No offline data.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, {cache: 'no-cache'}).catch(() => caches.match(e.request)));
});
