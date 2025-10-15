import { useState, useEffect } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

const UpdateNotification = ({ 
  show = false, 
  onUpdate, 
  onDismiss,
  message = "A new version is available. Would you like to update?",
  type = "update" // update, maintenance, feature
}) => {
  const [isVisible, setIsVisible] = useState(show);

  useEffect(() => {
    setIsVisible(show);
  }, [show]);

  const handleUpdate = () => {
    if (onUpdate) {
      onUpdate();
    }
    setIsVisible(false);
  };

  const handleDismiss = () => {
    if (onDismiss) {
      onDismiss();
    }
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  const getIcon = () => {
    switch (type) {
      case 'maintenance':
        return '🔧';
      case 'feature':
        return '✨';
      default:
        return '🆕';
    }
  };

  const getColors = () => {
    switch (type) {
      case 'maintenance':
        return {
          bg: 'bg-yellow-50 border-yellow-200',
          text: 'text-yellow-800',
          button: 'bg-yellow-600 hover:bg-yellow-700 text-white',
          dismissButton: 'text-yellow-500 hover:text-yellow-600'
        };
      case 'feature':
        return {
          bg: 'bg-purple-50 border-purple-200',
          text: 'text-purple-800',
          button: 'bg-purple-600 hover:bg-purple-700 text-white',
          dismissButton: 'text-purple-500 hover:text-purple-600'
        };
      default:
        return {
          bg: 'bg-blue-50 border-blue-200',
          text: 'text-blue-800',
          button: 'bg-blue-600 hover:bg-blue-700 text-white',
          dismissButton: 'text-blue-500 hover:text-blue-600'
        };
    }
  };

  const colors = getColors();

  return (
    <div 
      className={`fixed top-4 right-4 max-w-md p-4 border rounded-lg shadow-lg z-50 ${colors.bg}`}
      data-testid="update-notification"
      role="alert"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        <div className="text-2xl" aria-hidden="true">
          {getIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium ${colors.text}`}>
            {message}
          </p>
          
          <div className="mt-3 flex gap-2">
            <button
              onClick={handleUpdate}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${colors.button}`}
              data-testid="update-button"
            >
              Update Now
            </button>
            
            <button
              onClick={handleDismiss}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors bg-transparent hover:bg-gray-100 ${colors.text}`}
              data-testid="dismiss-button"
            >
              Later
            </button>
          </div>
        </div>
        
        <button
          onClick={handleDismiss}
          className={`p-1 rounded transition-colors ${colors.dismissButton}`}
          aria-label="Close notification"
          data-testid="close-button"
        >
          <XMarkIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// Hook for managing update notifications
export const useUpdateNotification = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [notificationData, setNotificationData] = useState({});

  const showUpdate = (data = {}) => {
    setNotificationData(data);
    setShowNotification(true);
  };

  const hideUpdate = () => {
    setShowNotification(false);
    setNotificationData({});
  };

  const handleUpdate = async () => {
    try {
      // Reload the page to get the latest version
      if ('serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.ready;
        if (registration.waiting) {
          registration.waiting.postMessage({ type: 'SKIP_WAITING' });
          return;
        }
      }
      
      // Fallback to page reload
      window.location.reload();
    } catch (error) {
      console.error('Failed to update:', error);
      // Still reload as fallback
      window.location.reload();
    }
  };

  return {
    showNotification,
    notificationData,
    showUpdate,
    hideUpdate,
    handleUpdate
  };
};

// Service Worker Update Detection
export const ServiceWorkerUpdateNotification = () => {
  const { 
    showNotification, 
    notificationData, 
    hideUpdate, 
    handleUpdate 
  } = useUpdateNotification();

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', (event) => {
        if (event.data && event.data.type === 'UPDATE_AVAILABLE') {
          setShowNotification(true);
        }
      });

      // Check for updates periodically
      const checkForUpdates = async () => {
        try {
          const registration = await navigator.serviceWorker.ready;
          if (registration.waiting) {
            setShowNotification(true);
          }
        } catch (error) {
          console.error('Failed to check for updates:', error);
        }
      };

      checkForUpdates();
      const interval = setInterval(checkForUpdates, 60000); // Check every minute

      return () => clearInterval(interval);
    }
  }, []);

  return (
    <UpdateNotification
      show={showNotification}
      onUpdate={handleUpdate}
      onDismiss={hideUpdate}
      message={notificationData.message || "A new version is available. Update now for the latest features and improvements."}
      type={notificationData.type || "update"}
    />
  );
};

export default UpdateNotification;