/**
 * PolarIS Service Worker
 * Minimal caching for offline functionality
 * Anti-engagement principle: No background sync or push notifications
 */

const CACHE_NAME = 'polaris-v1.0.0';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/css/styles.css',
  '/js/app.js',
  '/data/content.js',
  '/manifest.json'
];

// Install event - cache core assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(STATIC_ASSETS))
      .then(() => self.skipWaiting())
  );
});

// Activate event - cleanup old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(cacheName => cacheName !== CACHE_NAME)
          .map(cacheName => caches.delete(cacheName))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch event - serve from cache when offline
self.addEventListener('fetch', event => {
  // Only handle same-origin requests
  if (!event.request.url.startsWith(self.location.origin)) {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        // Return cached version if available
        if (cachedResponse) {
          return cachedResponse;
        }

        // Otherwise fetch from network
        return fetch(event.request).catch(() => {
          // If network fails and it's a navigation request, return offline page
          if (event.request.destination === 'document') {
            return new Response(`
              <!DOCTYPE html>
              <html>
              <head>
                <title>PolarIS - Offline</title>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <style>
                  body { 
                    font-family: system-ui, sans-serif; 
                    text-align: center; 
                    padding: 64px 16px;
                    max-width: 600px;
                    margin: 0 auto;
                  }
                  h1 { margin-bottom: 16px; }
                  p { margin: 8px 0; line-height: 1.4; }
                  .offline-message { 
                    border: 1px solid #000; 
                    padding: 24px; 
                    margin: 32px 0; 
                  }
                </style>
              </head>
              <body>
                <h1>PolarIS - Offline Mode</h1>
                <div class="offline-message">
                  <h2>Connection Required</h2>
                  <p>PolarIS requires an internet connection for first-time setup.</p>
                  <p>This offline message aligns with our anti-engagement philosophy:</p>
                  <p><strong>Use this time away from the app to practice yesterday's cognitive bias lesson in the real world.</strong></p>
                </div>
                <p>When you reconnect, PolarIS will resume your journey toward cognitive independence.</p>
                <p>Remember: The goal is to need this app less, not more.</p>
              </body>
              </html>
            `, {
              headers: { 'Content-Type': 'text/html' }
            });
          }
        });
      })
  );
});

// Anti-engagement: No background sync, no push notifications
// No analytics or tracking events
// Service worker intentionally minimal to avoid creating dependency