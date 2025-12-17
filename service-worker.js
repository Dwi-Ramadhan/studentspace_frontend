const CACHE_NAME = 'studentspace-v1';
const urlsToCache = [
    './',
    './index.html',
    './css/output.css',
    './js/config.js',
    './js/utils.js',
    './js/db.js',
    './js/services.js',
    './js/app.js',
    './assets/icon.png',
    './assets/icon-192.png',
    './assets/icon-512.png',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
    'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap'
];

self.addEventListener('install', event => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
            .catch(err => console.log('Cache error', err))
    );
});

self.addEventListener('fetch', event => {
    // Abaikan request selain http/https (misal chrome-extension)
    if (!event.request.url.startsWith('http')) return;

    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) return response;
                return fetch(event.request);
            })
    );
});

self.addEventListener('activate', event => {
    self.clients.claim();
});