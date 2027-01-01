const CACHE_NAME = 'okinawa-pwa-v15';
const APP_SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './firebase-config.js',
  './family-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // 僅快取同源靜態外殼；Firebase Auth / Firestore / 外部 API 交由瀏覽器與 Firestore IndexedDB 處理
  if (url.origin !== self.location.origin) {
    return;
  }

  // Network-First：連線時取最新版本並更新快取，離線時回退至快取
  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
