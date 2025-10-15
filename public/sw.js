// Service Worker for Elecxo E-commerce Platform
const CACHE_NAME = 'elecxo-cache-v1';
const RUNTIME_CACHE = 'elecxo-runtime-cache';
const IMAGE_CACHE = 'elecxo-image-cache';

// URLs to cache during installation
const STATIC_CACHE_URLS = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json',
  '/images/logo.png',
  '/images/placeholder.jpg'
];

// API endpoints to cache
const API_CACHE_PATTERNS = [
  /^https:\/\/api\.elecxo\.com\/categories/,
  /^https:\/\/api\.elecxo\.com\/products\/featured/,
  /^https:\/\/api\.elecxo\.com\/products\/\d+$/
];

// Image URL patterns
const IMAGE_PATTERNS = [
  /\.(?:png|jpg|jpeg|svg|gif|webp|avif)$/,
  /^https:\/\/images\.unsplash\.com/,
  /^https:\/\/cdn\.elecxo\.com\/images/
];

// Cache strategies
const CACHE_STRATEGIES = {
  CACHE_FIRST: 'cache-first',
  NETWORK_FIRST: 'network-first',
  STALE_WHILE_REVALIDATE: 'stale-while-revalidate',
  NETWORK_ONLY: 'network-only',
  CACHE_ONLY: 'cache-only'
};

// Install event - cache static resources
self.addEventListener('install', (event) => {
  console.log('Service Worker installing...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Caching static resources');
        return cache.addAll(STATIC_CACHE_URLS);
      })
      .then(() => {
        console.log('Static resources cached successfully');
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error('Failed to cache static resources:', error);
      })
  );
});

// Activate event - cleanup old caches
self.addEventListener('activate', (event) => {
  console.log('Service Worker activating...');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== CACHE_NAME && 
                cacheName !== RUNTIME_CACHE && 
                cacheName !== IMAGE_CACHE) {
              console.log('Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('Cache cleanup completed');
        return self.clients.claim();
      })
  );
});

// Fetch event - handle requests with appropriate caching strategy
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }

  // Skip chrome-extension and other non-http(s) URLs
  if (!url.protocol.startsWith('http')) {
    return;
  }

  const startTime = Date.now();
  
  event.respondWith(
    handleFetch(request).then((response) => {
      const endTime = Date.now();
      const duration = endTime - startTime;
      
      // Log slow requests
      if (duration > 1000) {
        console.log(`Slow request: ${request.url} took ${duration}ms`);
      }
      
      return response;
    })
  );
});

async function handleFetch(request) {
  // Bypass service worker caching in development to avoid HMR issues
  if (self.location.hostname === 'localhost') {
    try {
      return await fetch(request);
    } catch (error) {
      console.error('Fetch failed:', error);
      // Fallback for failed fetch in development (e.g., offline)
      return new Response('Development server not available.', {
        status: 503,
        statusText: 'Service Unavailable'
      });
    }
  }

  const url = new URL(request.url);
  
  try {
    // Determine caching strategy based on request type
    if (isImageRequest(request)) {
      return await handleImageRequest(request);
    } else if (isApiRequest(request)) {
      return await handleApiRequest(request);
    } else if (isStaticAsset(request)) {
      return await handleStaticAsset(request);
    } else if (isNavigationRequest(request)) {
      return await handleNavigationRequest(request);
    } else {
      return await handleGenericRequest(request);
    }
  } catch (error) {
    console.error('Fetch handler error:', error);
    return await handleFallback(request);
  }
}

// Image requests - Cache first with long expiration
async function handleImageRequest(request) {
  return await cacheFirst(request, IMAGE_CACHE, {
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    maxEntries: 100
  });
}

// API requests - Network first with short cache fallback
async function handleApiRequest(request) {
  // Cache frequently accessed API endpoints
  if (API_CACHE_PATTERNS.some(pattern => pattern.test(request.url))) {
    return await networkFirst(request, RUNTIME_CACHE, {
      maxAge: 5 * 60 * 1000, // 5 minutes
      maxEntries: 50
    });
  }
  
  // Don't cache other API requests (user-specific data)
  return await fetch(request);
}

// Static assets - Cache first
async function handleStaticAsset(request) {
  return await cacheFirst(request, CACHE_NAME);
}

// Navigation requests - Network first with offline fallback
async function handleNavigationRequest(request) {
  try {
    const response = await fetch(request);
    
    // Cache successful navigation responses
    if (response.ok) {
      const cache = await caches.open(RUNTIME_CACHE);
      cache.put(request, response.clone());
    }
    
    return response;
  } catch (error) {
    // Return cached version or offline page
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // Return offline page
    return await caches.match('/offline.html') || 
           new Response('Offline', { status: 200 });
  }
}

// Generic requests - Stale while revalidate
async function handleGenericRequest(request) {
  return await staleWhileRevalidate(request, RUNTIME_CACHE, {
    maxAge: 60 * 60 * 1000, // 1 hour
    maxEntries: 50
  });
}

// Caching strategies implementation
async function cacheFirst(request, cacheName, options = {}) {
  const cache = await caches.open(cacheName);
  const cachedResponse = await cache.match(request);

  if (cachedResponse) {
    if (options.maxAge) {
      const cacheTime = cachedResponse.headers.get('sw-cache-time');
      if (cacheTime && (Date.now() - parseInt(cacheTime)) > options.maxAge) {
        // Cache expired, fetch new version but return cached version for now
        const fetchPromise = fetch(request).then(networkResponse => {
          if (networkResponse.ok) {
            const responseToCache = networkResponse.clone();
            const headers = new Headers(responseToCache.headers);
            headers.set('sw-cache-time', Date.now().toString());
            
            responseToCache.arrayBuffer().then(buffer => {
              cache.put(request, new Response(buffer, {
                status: responseToCache.status,
                statusText: responseToCache.statusText,
                headers: headers
              }));
            });
          }
          return networkResponse;
        });
        return cachedResponse; // Return cached response immediately
      }
    }
    return cachedResponse;
  }

  // Not in cache, fetch from network
  const networkResponse = await fetch(request);
  if (networkResponse.ok) {
    const responseToCache = networkResponse.clone();
    const headers = new Headers(responseToCache.headers);
    headers.set('sw-cache-time', Date.now().toString());
    
    responseToCache.arrayBuffer().then(buffer => {
      cache.put(request, new Response(buffer, {
        status: responseToCache.status,
        statusText: responseToCache.statusText,
        headers: headers
      }));
    });
  }
  return networkResponse;
}

async function networkFirst(request, cacheName, options = {}) {
  const cache = await caches.open(cacheName);
  
  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const responseToCache = networkResponse.clone();
      const headers = new Headers(responseToCache.headers);
      headers.set('sw-cache-time', Date.now().toString());
      
      await cache.put(request, new Response(await responseToCache.arrayBuffer(), {
        status: responseToCache.status,
        statusText: responseToCache.statusText,
        headers: headers
      }));
      
      // Cleanup old entries
      if (options.maxEntries) {
        await cleanupCache(cache, options.maxEntries);
      }
    }
    return networkResponse;
  } catch (error) {
    const cachedResponse = await cache.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }
    throw error;
  }
}

async function staleWhileRevalidate(request, cacheName, options = {}) {
  const cache = await caches.open(cacheName);
  const cachedResponse = await cache.match(request);
  
  // Start network request in background
  const networkResponsePromise = fetch(request)
    .then(async (networkResponse) => {
      if (networkResponse.ok) {
        const responseToCache = networkResponse.clone();
        const headers = new Headers(responseToCache.headers);
        headers.set('sw-cache-time', Date.now().toString());
        
        await cache.put(request, new Response(await responseToCache.arrayBuffer(), {
          status: responseToCache.status,
          statusText: responseToCache.statusText,
          headers: headers
        }));
        
        if (options.maxEntries) {
          await cleanupCache(cache, options.maxEntries);
        }
      }
      return networkResponse;
    })
    .catch(() => null);
  
  // Return cached response immediately if available
  if (cachedResponse) {
    // Don't await the network request
    networkResponsePromise;
    return cachedResponse;
  }
  
  // No cached response, wait for network
  const networkResponse = await networkResponsePromise;
  if (networkResponse) {
    return networkResponse;
  }
  
  throw new Error('No cache and network failed');
}

// Cache cleanup
async function cleanupCache(cache, maxEntries) {
  const keys = await cache.keys();
  if (keys.length > maxEntries) {
    const keysToDelete = keys.slice(0, keys.length - maxEntries);
    await Promise.all(keysToDelete.map(key => cache.delete(key)));
  }
}

// Request type detection
function isImageRequest(request) {
  return IMAGE_PATTERNS.some(pattern => pattern.test(request.url)) ||
         request.destination === 'image';
}

function isApiRequest(request) {
  const url = new URL(request.url);
  return url.pathname.startsWith('/api/') || 
         url.hostname.includes('api.');
}

function isStaticAsset(request) {
  const url = new URL(request.url);
  return url.pathname.startsWith('/static/') ||
         /\.(js|css|woff|woff2|ttf|eot)$/.test(url.pathname);
}

function isNavigationRequest(request) {
  return request.mode === 'navigate' || 
         (request.method === 'GET' && 
          request.headers.get('accept') && 
          request.headers.get('accept').includes('text/html'));
}

// Fallback handler
async function handleFallback(request) {
  if (isNavigationRequest(request)) {
    const offlineResponse = await caches.match('/offline.html');
    if (offlineResponse) {
      return offlineResponse;
    }
  }
  
  if (isImageRequest(request)) {
    const placeholderResponse = await caches.match('/images/placeholder.jpg');
    if (placeholderResponse) {
      return placeholderResponse;
    }
  }
  
  return new Response('Resource not available offline', {
    status: 503,
    statusText: 'Service Unavailable'
  });
}

// Background sync for failed requests
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(handleBackgroundSync());
  }
});

async function handleBackgroundSync() {
  // Handle any queued requests that failed while offline
  console.log('Background sync triggered');
}

// Push notifications
self.addEventListener('push', (event) => {
  if (event.data) {
    const options = {
      body: event.data.text(),
      icon: '/images/icon-192.png',
      badge: '/images/badge-72.png',
      vibrate: [100, 50, 100],
      data: {
        dateOfArrival: Date.now(),
        primaryKey: 1
      },
      actions: [
        {
          action: 'explore',
          title: 'Go to site',
          icon: '/images/checkmark.png'
        },
        {
          action: 'close',
          title: 'Close notification',
          icon: '/images/xmark.png'
        }
      ]
    };
    
    event.waitUntil(
      self.registration.showNotification('Elecxo Notification', options)
    );
  }
});

// Notification click
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  
  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// Message handling from main thread
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Performance monitoring
self.addEventListener('fetch', (event) => {
  const startTime = Date.now();
  
  event.respondWith(
    handleFetch(event.request).then((response) => {
      const endTime = Date.now();
      const duration = endTime - startTime;
      
      // Log slow requests
      if (duration > 1000) {
        console.log(`Slow request: ${event.request.url} took ${duration}ms`);
      }
      
      return response;
    })
  );
});