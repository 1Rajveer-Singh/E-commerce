import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useServiceWorker, useOfflineStatus, usePWAInstall } from '../utils/serviceWorker';
import { usePerformanceMonitoring } from '../utils/performance';
import { OptimizedImage } from '../utils/imageOptimization';
import { useSEO } from '../utils/seo';

// Lazy loaded components for performance
const LazyUpdateNotification = lazy(() => 
  import('./UpdateNotification').catch(() => ({ default: () => null }))
);

const LazyOfflineBanner = lazy(() => 
  import('./OfflineBanner').catch(() => ({ default: () => null }))
);

const LazyInstallPrompt = lazy(() => 
  import('./InstallPrompt').catch(() => ({ default: () => null }))
);

// Performance optimized error boundary
class PerformanceErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // Log performance impact of errors
    console.error('Performance Error Boundary:', error, errorInfo);
    
    if (window.gtag) {
      window.gtag('event', 'exception', {
        description: error.toString(),
        fatal: false
      });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="performance-error-fallback">
          <h3>Something went wrong</h3>
          <p>We're working to fix this issue. Please refresh the page.</p>
          <button 
            onClick={() => window.location.reload()}
            className="btn btn-primary"
          >
            Refresh Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

// Main performance optimization wrapper
export function PerformanceOptimizer({ children }) {
  const { isRegistered, isUpdateAvailable, updateServiceWorker } = useServiceWorker();
  const { isOnline } = useOfflineStatus();
  const { isInstallable, installPWA } = usePWAInstall();
  const performanceMetrics = usePerformanceMonitoring();

  const [showPerformanceMetrics, setShowPerformanceMetrics] = useState(false);

  // SEO optimization for performance
  useSEO({
    title: 'Fast & Reliable Shopping - Elecxo',
    description: 'Experience lightning-fast shopping with offline support and optimized performance',
    keywords: 'fast shopping, offline support, PWA, performance optimized',
    structuredData: {
      '@type': 'WebSite',
      name: 'Elecxo',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://elecxo.com/search?q={search_term_string}',
        'query-input': 'required name=search_term_string'
      }
    }
  });

  // Preload critical resources on mount
  useEffect(() => {
    const preloadCriticalResources = () => {
      // Preload critical images
      const criticalImages = [
        '/images/logo.png',
        '/images/hero-banner.jpg',
        '/images/placeholder.jpg'
      ];

      criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
      });

      // Preload critical CSS
      const criticalCSS = [
        '/css/critical.css'
      ];

      criticalCSS.forEach(href => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'style';
        link.href = href;
        document.head.appendChild(link);
      });
    };

    // Run preloading after initial render
    requestIdleCallback(preloadCriticalResources, { timeout: 1000 });
  }, []);

  // Performance metrics display (dev mode only)
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      const handleKeyPress = (e) => {
        if (e.ctrlKey && e.shiftKey && e.key === 'P') {
          setShowPerformanceMetrics(prev => !prev);
        }
      };
      
      document.addEventListener('keydown', handleKeyPress);
      return () => document.removeEventListener('keydown', handleKeyPress);
    }
  }, []);

  return (
    <PerformanceErrorBoundary>
      <div className="performance-optimizer">
        {children}
        
        {/* Performance notifications */}
        <Suspense fallback={null}>
          {isUpdateAvailable && (
            <LazyUpdateNotification onUpdate={updateServiceWorker} />
          )}
          
          {!isOnline && (
            <LazyOfflineBanner />
          )}
          
          {isInstallable && (
            <LazyInstallPrompt onInstall={installPWA} />
          )}
        </Suspense>

        {/* Performance metrics display (dev only) */}
        {process.env.NODE_ENV === 'development' && showPerformanceMetrics && (
          <PerformanceMetricsDisplay metrics={performanceMetrics} />
        )}
      </div>
    </PerformanceErrorBoundary>
  );
}

// Update notification component
function UpdateNotification({ onUpdate }) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="update-notification" role="alert">
      <div className="update-content">
        <div className="update-icon">🚀</div>
        <div className="update-text">
          <h4>New version available!</h4>
          <p>Update now to get the latest features and improvements.</p>
        </div>
        <div className="update-actions">
          <button onClick={onUpdate} className="btn btn-primary">
            Update Now
          </button>
          <button 
            onClick={() => setIsVisible(false)} 
            className="btn btn-secondary"
          >
            Later
          </button>
        </div>
      </div>
      
      <style jsx>{`
        .update-notification {
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: 10000;
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          padding: 1rem;
          max-width: 350px;
          animation: slideIn 0.3s ease-out;
        }
        
        .update-content {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }
        
        .update-icon {
          font-size: 2rem;
          flex-shrink: 0;
        }
        
        .update-text h4 {
          margin: 0 0 0.5rem;
          font-size: 1rem;
          color: #2d3436;
        }
        
        .update-text p {
          margin: 0 0 1rem;
          font-size: 0.9rem;
          color: #636e72;
        }
        
        .update-actions {
          display: flex;
          gap: 0.5rem;
        }
        
        .btn {
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 6px;
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .btn-primary {
          background: #667eea;
          color: white;
        }
        
        .btn-secondary {
          background: #f8f9fa;
          color: #6c757d;
        }
        
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}

// Offline banner component
function OfflineBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="offline-banner" role="alert">
      <div className="offline-content">
        <span className="offline-icon">📡</span>
        <span className="offline-text">You're offline. Some features may be limited.</span>
        <button 
          onClick={() => setIsVisible(false)}
          className="offline-close"
          aria-label="Dismiss offline notification"
        >
          ×
        </button>
      </div>
      
      <style jsx>{`
        .offline-banner {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 9999;
          background: #ff7675;
          color: white;
          padding: 0.8rem;
          text-align: center;
          font-size: 0.9rem;
        }
        
        .offline-content {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        
        .offline-close {
          background: none;
          border: none;
          color: white;
          font-size: 1.2rem;
          cursor: pointer;
          margin-left: auto;
          padding: 0 0.5rem;
        }
      `}</style>
    </div>
  );
}

// PWA install prompt component
function InstallPrompt({ onInstall }) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const handleInstall = async () => {
    const installed = await onInstall();
    if (installed) {
      setIsVisible(false);
    }
  };

  return (
    <div className="install-prompt">
      <div className="install-content">
        <div className="install-icon">📱</div>
        <div className="install-text">
          <h4>Install Elecxo App</h4>
          <p>Get the full app experience with offline support!</p>
        </div>
        <div className="install-actions">
          <button onClick={handleInstall} className="btn btn-primary">
            Install
          </button>
          <button 
            onClick={() => setIsVisible(false)} 
            className="btn btn-secondary"
          >
            Not Now
          </button>
        </div>
      </div>
      
      <style jsx>{`
        .install-prompt {
          position: fixed;
          bottom: 20px;
          left: 20px;
          right: 20px;
          z-index: 10000;
          background: white;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          padding: 1rem;
          max-width: 400px;
          margin: 0 auto;
          animation: slideUp 0.3s ease-out;
        }
        
        .install-content {
          display: flex;
          gap: 1rem;
          align-items: center;
        }
        
        .install-icon {
          font-size: 2rem;
          flex-shrink: 0;
        }
        
        .install-text {
          flex: 1;
        }
        
        .install-text h4 {
          margin: 0 0 0.25rem;
          font-size: 1rem;
          color: #2d3436;
        }
        
        .install-text p {
          margin: 0;
          font-size: 0.8rem;
          color: #636e72;
        }
        
        .install-actions {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        
        .btn {
          padding: 0.5rem 1rem;
          border: none;
          border-radius: 6px;
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.2s;
          white-space: nowrap;
        }
        
        .btn-primary {
          background: #667eea;
          color: white;
        }
        
        .btn-secondary {
          background: #f8f9fa;
          color: #6c757d;
        }
        
        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        @media (max-width: 480px) {
          .install-prompt {
            left: 10px;
            right: 10px;
            bottom: 10px;
          }
          
          .install-content {
            flex-direction: column;
            text-align: center;
          }
          
          .install-actions {
            flex-direction: row;
            justify-content: center;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

// Performance metrics display (development only)
function PerformanceMetricsDisplay({ metrics }) {
  if (!metrics) return null;

  return (
    <div className="performance-metrics">
      <div className="metrics-header">
        <h4>Performance Metrics</h4>
        <small>Press Ctrl+Shift+P to toggle</small>
      </div>
      
      <div className="metrics-grid">
        {Object.entries(metrics).map(([key, value]) => (
          <div key={key} className="metric-item">
            <span className="metric-label">{key}:</span>
            <span className="metric-value">
              {typeof value === 'number' ? `${value.toFixed(2)}ms` : String(value)}
            </span>
          </div>
        ))}
      </div>
      
      <style jsx>{`
        .performance-metrics {
          position: fixed;
          top: 10px;
          left: 10px;
          background: rgba(0, 0, 0, 0.9);
          color: white;
          padding: 1rem;
          border-radius: 8px;
          font-family: monospace;
          font-size: 0.8rem;
          z-index: 10001;
          max-width: 300px;
        }
        
        .metrics-header h4 {
          margin: 0 0 0.5rem;
          color: #00ff88;
        }
        
        .metrics-header small {
          color: #888;
        }
        
        .metrics-grid {
          display: grid;
          gap: 0.25rem;
        }
        
        .metric-item {
          display: flex;
          justify-content: space-between;
        }
        
        .metric-label {
          color: #ccc;
        }
        
        .metric-value {
          color: #00ff88;
          font-weight: bold;
        }
      `}</style>
    </div>
  );
}

// Critical CSS inlining utility
export function CriticalCSS() {
  useEffect(() => {
    // Inline critical CSS to prevent render blocking
    const criticalStyles = `
      /* Critical above-the-fold styles */
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        margin: 0;
        padding: 0;
        line-height: 1.6;
      }
      
      .loading-spinner {
        display: inline-block;
        width: 20px;
        height: 20px;
        border: 2px solid #f3f3f3;
        border-top: 2px solid #667eea;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }
      
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      
      /* Critical layout styles */
      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 1rem;
      }
      
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
    `;

    const styleElement = document.createElement('style');
    styleElement.innerHTML = criticalStyles;
    document.head.appendChild(styleElement);

    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  return null;
}

export default PerformanceOptimizer;