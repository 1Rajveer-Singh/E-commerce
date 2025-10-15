import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import Button from './ui/Button';
import Card from './ui/Card';

const PWAInstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Check if app is already installed
    const checkIfInstalled = () => {
      const isStandaloneMode = window.matchMedia('(display-mode: standalone)').matches;
      const isInWebAppiOS = window.navigator.standalone === true;
      const isInstalled = isStandaloneMode || isInWebAppiOS;
      
      setIsStandalone(isInstalled);
      setIsInstalled(isInstalled);
      
      // Check if iOS
      const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
      setIsIOS(iOS);
    };

    checkIfInstalled();

    // Listen for beforeinstallprompt event
    const handleBeforeInstallPrompt = (e) => {
      console.log('PWA: beforeinstallprompt event fired');
      e.preventDefault();
      setDeferredPrompt(e);
      
      // Show install prompt after a delay if not installed
      if (!isInstalled) {
        setTimeout(() => {
          setShowInstallPrompt(true);
        }, 30000); // Show after 30 seconds
      }
    };

    // Listen for app installed event
    const handleAppInstalled = () => {
      console.log('PWA: App was installed');
      setIsInstalled(true);
      setShowInstallPrompt(false);
      setDeferredPrompt(null);
      toast.success('App installed successfully! 🎉');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [isInstalled]);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      if (isIOS) {
        // Show iOS install instructions
        setShowInstallPrompt(true);
        return;
      } else {
        toast.error('Installation not available at this time');
        return;
      }
    }

    // Show the install prompt
    const result = await deferredPrompt.prompt();
    console.log('PWA: User response to install prompt:', result);

    if (result.outcome === 'accepted') {
      console.log('PWA: User accepted the install prompt');
      toast.success('Installing app...');
    } else {
      console.log('PWA: User dismissed the install prompt');
    }

    setDeferredPrompt(null);
    setShowInstallPrompt(false);
  };

  const handleDismiss = () => {
    setShowInstallPrompt(false);
    // Don't show again for this session
    sessionStorage.setItem('pwa-install-dismissed', 'true');
  };

  // Don't show if already installed, dismissed, or on desktop
  if (isInstalled || 
      sessionStorage.getItem('pwa-install-dismissed') || 
      (!deferredPrompt && !isIOS) ||
      !showInstallPrompt) {
    return null;
  }

  return (
    <>
      {/* Install Prompt for Android/Chrome */}
      {!isIOS && deferredPrompt && (
        <div className="fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-4 md:w-80">
          <Card className="border-2 border-indigo-500 shadow-lg">
            <Card.Content className="p-4">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  📱
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 mb-1">
                    Install Elecxo App
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    Get the full app experience with offline access and push notifications!
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={handleInstallClick}
                      className="flex-1"
                    >
                      Install
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleDismiss}
                    >
                      ✕
                    </Button>
                  </div>
                </div>
              </div>
            </Card.Content>
          </Card>
        </div>
      )}

      {/* Install Instructions for iOS */}
      {isIOS && showInstallPrompt && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-50 md:items-center md:justify-center">
          <div className="bg-white w-full rounded-t-xl md:w-96 md:rounded-xl">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Install Elecxo App
                </h3>
                <button
                  onClick={handleDismiss}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  🏪
                </div>
                <p className="text-gray-600 mb-4">
                  Add Elecxo to your home screen for quick access and a native app experience.
                </p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">
                      Tap the <strong>Share</strong> button 
                      <span className="inline-block mx-1">📤</span>
                      in your browser
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">
                      Select <strong>"Add to Home Screen"</strong>
                      <span className="inline-block mx-1">➕</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-700">
                      Tap <strong>"Add"</strong> to install the app
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={handleDismiss}
                  className="flex-1"
                >
                  Maybe Later
                </Button>
                <Button
                  variant="primary"
                  onClick={handleDismiss}
                  className="flex-1"
                >
                  Got It!
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Enhanced mobile features component
export const MobileEnhancements = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [installPromptEvent, setInstallPromptEvent] = useState(null);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Handle PWA install prompt
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setInstallPromptEvent(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  return (
    <>
      {/* Offline indicator */}
      {!isOnline && (
        <div className="fixed top-0 left-0 right-0 bg-orange-500 text-white text-center py-2 z-50">
          <div className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            <span className="text-sm font-medium">You're offline - Some features may be limited</span>
          </div>
        </div>
      )}

      {/* PWA Install Prompt */}
      <PWAInstallPrompt />

      {/* Touch-friendly scroll indicator for mobile */}
      <style jsx>{`
        @media (max-width: 768px) {
          .scroll-hint {
            -webkit-overflow-scrolling: touch;
            scroll-behavior: smooth;
          }
          
          .scroll-hint::-webkit-scrollbar {
            display: none;
          }
          
          .touch-action-manipulation {
            touch-action: manipulation;
          }
        }
      `}</style>
    </>
  );
};

export default PWAInstallPrompt;