// minimal service worker so Android Chrome offers "Install app"; network-first, no offline data
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', () => {});
