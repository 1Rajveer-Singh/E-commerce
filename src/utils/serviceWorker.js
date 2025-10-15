// Service Worker Registration and Management
import { reportWebVitals } from './performance';

class ServiceWorkerManager {
  constructor() {
    this.registration = null;
    this.isUpdateAvailable = false;
    this.updateCallbacks = new Set();
  }

  async register() {
    if (!('serviceWorker' in navigator)) {
      console.warn('Service Worker not supported');
      return false;
    }

    try {
      this.registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/'
      });

      console.log('Service Worker registered:', this.registration);

      // Listen for updates
      this.registration.addEventListener('updatefound', () => {
        this.handleUpdateFound();
      });

      // Check for existing waiting worker
      if (this.registration.waiting) {
        this.handleWaitingWorker();
      }

      // Listen for controller change
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        this.handleControllerChange();
      });

      // Listen for messages from service worker
      navigator.serviceWorker.addEventListener('message', (event) => {
        this.handleMessage(event);
      });

      return true;
    } catch (error) {
      console.error('Service Worker registration failed:', error);
      return false;
    }
  }

  handleUpdateFound() {
    const newWorker = this.registration.installing;
    
    newWorker.addEventListener('statechange', () => {
      if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
        // New worker is installed, update is available
        this.isUpdateAvailable = true;
        this.notifyUpdateAvailable();
      }
    });
  }

  handleWaitingWorker() {
    this.isUpdateAvailable = true;
    this.notifyUpdateAvailable();
  }

  handleControllerChange() {
    // Page is now controlled by new service worker
    window.location.reload();
  }

  handleMessage(event) {
    const { data } = event;
    
    switch (data.type) {
      case 'CACHE_UPDATED':
        console.log('Cache updated:', data.payload);
        break;
      case 'OFFLINE_READY':
        this.notifyOfflineReady();
        break;
      default:
        console.log('Unknown message from SW:', data);
    }
  }

  notifyUpdateAvailable() {
    this.updateCallbacks.forEach(callback => {
      try {
        callback({ type: 'UPDATE_AVAILABLE' });
      } catch (error) {
        console.error('Update callback error:', error);
      }
    });
  }

  notifyOfflineReady() {
    this.updateCallbacks.forEach(callback => {
      try {
        callback({ type: 'OFFLINE_READY' });
      } catch (error) {
        console.error('Offline callback error:', error);
      }
    });
  }

  onUpdate(callback) {
    this.updateCallbacks.add(callback);
    
    // Return unsubscribe function
    return () => {
      this.updateCallbacks.delete(callback);
    };
  }

  async skipWaiting() {
    if (this.registration && this.registration.waiting) {
      this.registration.waiting.postMessage({ type: 'SKIP_WAITING' });
    }
  }

  async update() {
    if (this.registration) {
      try {
        await this.registration.update();
      } catch (error) {
        console.error('Failed to update service worker:', error);
      }
    }
  }

  async unregister() {
    if (this.registration) {
      try {
        await this.registration.unregister();
        this.registration = null;
        console.log('Service Worker unregistered');
        return true;
      } catch (error) {
        console.error('Failed to unregister service worker:', error);
        return false;
      }
    }
    return false;
  }

  getRegistration() {
    return this.registration;
  }

  isSupported() {
    return 'serviceWorker' in navigator;
  }

  isRegistered() {
    return this.registration !== null;
  }

  isControlled() {
    return navigator.serviceWorker.controller !== null;
  }
}

// React hook for service worker
export function useServiceWorker() {
  const [swManager] = useState(() => new ServiceWorkerManager());
  const [isRegistered, setIsRegistered] = useState(false);
  const [isUpdateAvailable, setIsUpdateAvailable] = useState(false);
  const [isOfflineReady, setIsOfflineReady] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let unsubscribe;

    const registerSW = async () => {
      try {
        const registered = await swManager.register();
        setIsRegistered(registered);
        
        if (registered) {
          unsubscribe = swManager.onUpdate((event) => {
            switch (event.type) {
              case 'UPDATE_AVAILABLE':
                setIsUpdateAvailable(true);
                break;
              case 'OFFLINE_READY':
                setIsOfflineReady(true);
                break;
            }
          });
        }
      } catch (err) {
        setError(err);
        console.error('Service worker registration error:', err);
      }
    };

    registerSW();

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [swManager]);

  const updateServiceWorker = useCallback(async () => {
    try {
      await swManager.skipWaiting();
      setIsUpdateAvailable(false);
    } catch (error) {
      console.error('Failed to update service worker:', error);
    }
  }, [swManager]);

  const refreshApp = useCallback(() => {
    window.location.reload();
  }, []);

  return {
    isRegistered,
    isUpdateAvailable,
    isOfflineReady,
    error,
    updateServiceWorker,
    refreshApp,
    swManager
  };
}

// Offline detection hook
export function useOfflineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      reportWebVitals('connection', { type: 'online' });
    };

    const handleOffline = () => {
      setIsOnline(false);
      reportWebVitals('connection', { type: 'offline' });
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return {
    isOnline,
    isOffline: !isOnline
  };
}

// PWA Install prompt hook
export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches || 
        window.navigator.standalone) {
      setIsInstalled(true);
    }

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setIsInstallable(false);
      setDeferredPrompt(null);
      
      // Track installation
      reportWebVitals('pwa', { action: 'install' });
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const installPWA = useCallback(async () => {
    if (!deferredPrompt) return false;

    try {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      
      setDeferredPrompt(null);
      setIsInstallable(false);
      
      if (outcome === 'accepted') {
        reportWebVitals('pwa', { action: 'install-accepted' });
        return true;
      } else {
        reportWebVitals('pwa', { action: 'install-dismissed' });
        return false;
      }
    } catch (error) {
      console.error('PWA installation error:', error);
      return false;
    }
  }, [deferredPrompt]);

  return {
    isInstallable,
    isInstalled,
    installPWA
  };
}

// Cache management utilities
export class CacheManager {
  static async clearCache(cacheName) {
    try {
      await caches.delete(cacheName);
      console.log(`Cache cleared: ${cacheName}`);
      return true;
    } catch (error) {
      console.error(`Failed to clear cache ${cacheName}:`, error);
      return false;
    }
  }

  static async clearAllCaches() {
    try {
      const cacheNames = await caches.keys();
      await Promise.all(cacheNames.map(name => caches.delete(name)));
      console.log('All caches cleared');
      return true;
    } catch (error) {
      console.error('Failed to clear all caches:', error);
      return false;
    }
  }

  static async getCacheSize(cacheName) {
    try {
      const cache = await caches.open(cacheName);
      const keys = await cache.keys();
      
      let totalSize = 0;
      for (const key of keys) {
        const response = await cache.match(key);
        if (response) {
          const blob = await response.blob();
          totalSize += blob.size;
        }
      }
      
      return {
        entries: keys.length,
        size: totalSize,
        sizeFormatted: formatBytes(totalSize)
      };
    } catch (error) {
      console.error(`Failed to get cache size for ${cacheName}:`, error);
      return { entries: 0, size: 0, sizeFormatted: '0 B' };
    }
  }

  static async getAllCacheInfo() {
    try {
      const cacheNames = await caches.keys();
      const cacheInfoPromises = cacheNames.map(async (name) => ({
        name,
        ...(await this.getCacheSize(name))
      }));
      
      return await Promise.all(cacheInfoPromises);
    } catch (error) {
      console.error('Failed to get cache info:', error);
      return [];
    }
  }
}

// Utility functions
function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Background sync utilities
export class BackgroundSyncManager {
  static async registerSync(tag) {
    if ('serviceWorker' in navigator && 'sync' in window.ServiceWorkerRegistration.prototype) {
      try {
        const registration = await navigator.serviceWorker.ready;
        await registration.sync.register(tag);
        console.log(`Background sync registered: ${tag}`);
        return true;
      } catch (error) {
        console.error(`Failed to register background sync ${tag}:`, error);
        return false;
      }
    }
    return false;
  }

  static async queueRequest(request) {
    // Queue failed requests for retry when online
    const queuedRequests = JSON.parse(localStorage.getItem('queuedRequests') || '[]');
    
    queuedRequests.push({
      url: request.url,
      method: request.method,
      headers: [...request.headers.entries()],
      body: await request.text(),
      timestamp: Date.now()
    });
    
    localStorage.setItem('queuedRequests', JSON.stringify(queuedRequests));
    
    // Register background sync
    await this.registerSync('background-sync');
  }

  static async processQueuedRequests() {
    const queuedRequests = JSON.parse(localStorage.getItem('queuedRequests') || '[]');
    
    if (queuedRequests.length === 0) return;
    
    const processedRequests = [];
    
    for (const queuedRequest of queuedRequests) {
      try {
        const response = await fetch(queuedRequest.url, {
          method: queuedRequest.method,
          headers: new Headers(queuedRequest.headers),
          body: queuedRequest.body
        });
        
        if (response.ok) {
          processedRequests.push(queuedRequest);
        }
      } catch (error) {
        console.error('Failed to process queued request:', error);
      }
    }
    
    // Remove processed requests
    if (processedRequests.length > 0) {
      const remainingRequests = queuedRequests.filter(
        req => !processedRequests.some(processed => 
          processed.url === req.url && processed.timestamp === req.timestamp
        )
      );
      
      localStorage.setItem('queuedRequests', JSON.stringify(remainingRequests));
    }
  }
}

// Export singleton instance
export const serviceWorkerManager = new ServiceWorkerManager();

// Auto-register on import (for non-React usage)
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  serviceWorkerManager.register().catch(console.error);
}