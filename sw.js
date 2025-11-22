// Service Worker for Port-Mystral PWA
// Version 1.0.1

const CACHE_NAME = 'port-mystral-v1';
const OFFLINE_URL = '/index.html';

// Files to cache for offline functionality
const urlsToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/script.js',
    '/manifest.json',
    '/images/hero-image.jpg',
    '/images/lena-avatar.jpg',
    '/images/theo-avatar.jpg',
    '/images/archimede-avatar.jpg',
    '/images/author-photo.jpg'
];

// Install event - cache resources
self.addEventListener('install', (event) => {
    console.log('[Service Worker] Installation en cours...');

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('[Service Worker] Mise en cache des fichiers');
                return cache.addAll(urlsToCache);
            })
            .then(() => {
                console.log('[Service Worker] Installation réussie !');
                return self.skipWaiting();
            })
            .catch((error) => {
                console.error('[Service Worker] Erreur lors de la mise en cache:', error);
            })
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    console.log('[Service Worker] Activation en cours...');

    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames.map((cacheName) => {
                        if (cacheName !== CACHE_NAME) {
                            console.log('[Service Worker] Suppression de l\'ancien cache:', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            })
            .then(() => {
                console.log('[Service Worker] Activation réussie !');
                return self.clients.claim();
            })
    );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
    // Skip cross-origin requests
    if (!event.request.url.startsWith(self.location.origin)) {
        return;
    }

    event.respondWith(
        caches.match(event.request)
            .then((cachedResponse) => {
                // Return cached version if available
                if (cachedResponse) {
                    console.log('[Service Worker] Serving from cache:', event.request.url);
                    return cachedResponse;
                }

                // Otherwise, fetch from network
                return fetch(event.request)
                    .then((response) => {
                        // Don't cache if not a valid response
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }

                        // Clone the response
                        const responseToCache = response.clone();

                        // Add to cache for future use
                        caches.open(CACHE_NAME)
                            .then((cache) => {
                                cache.put(event.request, responseToCache);
                            });

                        return response;
                    })
                    .catch((error) => {
                        console.error('[Service Worker] Fetch failed:', error);

                        // If offline and requesting a page, show offline page
                        if (event.request.mode === 'navigate') {
                            return caches.match(OFFLINE_URL);
                        }

                        // For other resources, you could return a fallback image or response
                        return new Response(
                            '<h1>🌊 Oups ! Tu es hors ligne</h1><p>Il semble que tu n\'aies pas de connexion internet. Certaines fonctionnalités peuvent ne pas être disponibles.</p><p>Reconnecte-toi pour profiter pleinement de l\'aventure de Port-Mystral !</p>',
                            {
                                headers: { 'Content-Type': 'text/html; charset=utf-8' }
                            }
                        );
                    });
            })
    );
});

// Message event - handle messages from the app
self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }

    if (event.data && event.data.type === 'CACHE_URLS') {
        event.waitUntil(
            caches.open(CACHE_NAME)
                .then((cache) => cache.addAll(event.data.urls))
        );
    }
});

// Background sync (if needed in the future)
self.addEventListener('sync', (event) => {
    console.log('[Service Worker] Background sync:', event.tag);

    if (event.tag === 'sync-poll-results') {
        event.waitUntil(
            // Sync poll results when back online
            syncPollResults()
        );
    }
});

async function syncPollResults() {
    // Placeholder for future sync functionality
    console.log('[Service Worker] Syncing poll results...');
    return Promise.resolve();
}

console.log('[Service Worker] Script chargé - Prêt pour Port-Mystral ! 🌊🔬');
