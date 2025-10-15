import React, { useState, useEffect } from 'react';
import { XMarkIcon, ExclamationTriangleIcon, InformationCircleIcon } from '@heroicons/react/24/outline';

const NetworkStatus = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showOfflineNotice, setShowOfflineNotice] = useState(false);
  const [apiStatus, setApiStatus] = useState('unknown');

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowOfflineNotice(false);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowOfflineNotice(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check API status
    const checkAPI = async () => {
      try {
        const response = await fetch('/api/health');
        setApiStatus(response.ok ? 'connected' : 'error');
      } catch (error) {
        setApiStatus('disconnected');
        setShowOfflineNotice(true);
      }
    };

    checkAPI();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!showOfflineNotice && apiStatus === 'connected') {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 bg-amber-50 border-b border-amber-200 px-4 py-3 z-50">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center">
          <InformationCircleIcon className="h-5 w-5 text-amber-600 mr-2 flex-shrink-0" />
          <div className="text-sm text-amber-800">
            <span className="font-medium">Demo Mode: </span>
            {!isOnline 
              ? "You're offline. Showing sample data." 
              : apiStatus === 'disconnected' 
              ? "Backend unavailable. Showing sample products and categories."
              : "Some features may be limited."
            }
          </div>
        </div>
        <button
          onClick={() => setShowOfflineNotice(false)}
          className="text-amber-600 hover:text-amber-800 transition-colors"
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default NetworkStatus;