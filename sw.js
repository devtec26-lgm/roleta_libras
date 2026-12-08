const CACHE_NAME = 'roleta_libras-v2';
const ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './offline.js',
    './backlibras.jpg',
    './roletaico.jpg',
    './icon-192.png',
    './icon-512.png'
];

// Instala o Service Worker e guarda os arquivos no cache
self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
});
// Ativa o Service Worker e limpa caches antigos, se houver
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.map((key) => {
                    if (key !== CACHE_NAME) {
                        return caches.delete(key);
                    }
                })
            );
        })
    );
});// Serve os arquivos direto do cache quando estiver offline
self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((cachedResponse) => {
            return cachedResponse || fetch(e.request);
        })
    );
});