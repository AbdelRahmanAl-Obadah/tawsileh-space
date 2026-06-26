// ===================================================
// sw.js - Service Worker for Tawsileh PWA
// ===================================================

const CACHE_NAME = 'tawsileh-v1.0.0';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/rides.html',
  '/create-ride.html',
  '/login.html',
  '/register.html',
  '/profile.html',
  '/notifications.html',
  '/style.css',
  '/manifest.json',
];

// Install - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS.map(url => new Request(url, { cache: 'reload' })));
    }).catch(err => console.log('Cache install error:', err))
  );
  self.skipWaiting();
});

// Activate - clean old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch - network first, cache fallback
self.addEventListener('fetch', (event) => {
  const { request } = event;
  
  // Skip non-GET and Firebase requests
  if (request.method !== 'GET') return;
  if (request.url.includes('firebaseapp.com') || 
      request.url.includes('googleapis.com') ||
      request.url.includes('gstatic.com') ||
      request.url.includes('firestore.googleapis.com')) return;

  event.respondWith(
    fetch(request)
      .then(response => {
        // Cache successful responses for static assets
        if (response.ok && response.type === 'basic') {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, responseClone));
        }
        return response;
      })
      .catch(() => caches.match(request).then(cached => {
        if (cached) return cached;
        // Offline fallback
        if (request.headers.get('accept')?.includes('text/html')) {
          return caches.match('/index.html');
        }
      }))
  );
});

// Push notifications
self.addEventListener('push', (event) => {
  if (!event.data) return;
  const data = event.data.json();
  event.waitUntil(
    self.registration.showNotification(data.title || 'توصيلة', {
      body: data.body || '',
      icon: '/public/icons/icon-192.png',
      badge: '/public/icons/icon-192.png',
      dir: 'rtl',
      lang: 'ar',
      tag: data.tag || 'tawsileh',
      data: { url: data.url || '/' }
    })
  );
});

// Notification click
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = event.notification.data?.url || '/';
  event.waitUntil(clients.openWindow(url));
});
