import React, { Suspense, lazy, Component } from 'react';
import { performanceMonitor } from './performance';

// Loading component for Suspense fallbacks
export const LoadingSpinner = ({ size = 'medium', text = 'Loading...' }) => {
  const sizeClasses = {
    small: 'h-4 w-4',
    medium: 'h-8 w-8',
    large: 'h-12 w-12'
  };

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className={`animate-spin rounded-full border-b-2 border-blue-600 ${sizeClasses[size]}`}></div>
      {text && <p className="mt-4 text-sm text-gray-600">{text}</p>}
    </div>
  );
};

// Enhanced lazy loading with error boundaries and performance monitoring
export const createLazyComponent = (
  importFn,
  fallback = <LoadingSpinner />,
  componentName = 'LazyComponent'
) => {
  const LazyComponent = lazy(() => {
    const startTime = performance.now();
    performanceMonitor.mark(`${componentName}-lazy-start`);
    
    return importFn().then(module => {
      const loadTime = performance.now() - startTime;
      performanceMonitor.mark(`${componentName}-lazy-end`);
      performanceMonitor.recordMetric('lazy-component-load', {
        component: componentName,
        loadTime,
        timestamp: Date.now()
      });
      
      return module;
    });
  });

  const WrappedComponent = (props) => (
    <ErrorBoundary fallback={<LazyLoadError componentName={componentName} />}>
      <Suspense fallback={fallback}>
        <LazyComponent {...props} />
      </Suspense>
    </ErrorBoundary>
  );

  WrappedComponent.displayName = `Lazy(${componentName})`;
  return WrappedComponent;
};

// Error boundary for lazy loaded components
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ error, errorInfo });
    
    // Log error to performance monitoring
    performanceMonitor.recordMetric('component-error', {
      error: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      timestamp: Date.now()
    });
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <LazyLoadError 
          error={this.state.error} 
          errorInfo={this.state.errorInfo}
        />
      );
    }

    return this.props.children;
  }
}

// Error component for failed lazy loads
const LazyLoadError = ({ componentName, error, errorInfo }) => (
  <div className="flex flex-col items-center justify-center p-8 text-center">
    <div className="text-red-500 mb-4">
      <svg className="w-12 h-12 mx-auto" fill="currentColor" viewBox="0 0 20 20">
        <path 
          fillRule="evenodd" 
          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" 
          clipRule="evenodd" 
        />
      </svg>
    </div>
    <h3 className="text-lg font-medium text-gray-900 mb-2">
      Failed to load {componentName || 'component'}
    </h3>
    <p className="text-gray-600 mb-4">
      Something went wrong while loading this section.
    </p>
    <button
      onClick={() => window.location.reload()}
      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
    >
      Reload Page
    </button>
    {process.env.NODE_ENV === 'development' && error && (
      <details className="mt-4 text-left">
        <summary className="cursor-pointer text-sm text-gray-500">
          Error Details (Development Only)
        </summary>
        <pre className="mt-2 text-xs text-red-600 bg-red-50 p-2 rounded overflow-auto">
          {error.stack}
        </pre>
      </details>
    )}
  </div>
);

// Preload utility for lazy components
export const preloadComponent = (importFn) => {
  return importFn();
};

// Route-based code splitting helper
export const createRouteComponent = (importFn, routeName) => {
  return createLazyComponent(
    importFn,
    <LoadingSpinner size="large" text={`Loading ${routeName}...`} />,
    `Route-${routeName}`
  );
};

// Lazy component definitions for major routes
export const LazyPages = {
  // Authentication pages
  LoginPage: createRouteComponent(
    () => import('../pages/auth/LoginPage'),
    'Login'
  ),
  RegisterPage: createRouteComponent(
    () => import('../pages/auth/RegisterPage'),
    'Register'
  ),
  ForgotPasswordPage: createRouteComponent(
    () => import('../pages/auth/ForgotPasswordPage'),
    'ForgotPassword'
  ),

  // Shop pages
  ShopPage: createRouteComponent(
    () => import('../pages/ShopPage'),
    'Shop'
  ),
  ProductDetailPage: createRouteComponent(
    () => import('../pages/ProductDetailPage'),
    'ProductDetail'
  ),
  CartPage: createRouteComponent(
    () => import('../pages/CartPage'),
    'Cart'
  ),
  CheckoutPage: createRouteComponent(
    () => import('../pages/CheckoutPage'),
    'Checkout'
  ),

  // User account pages
  ProfilePage: createRouteComponent(
    () => import('../pages/user/ProfilePage'),
    'Profile'
  ),
  WishlistPage: createRouteComponent(
    () => import('../pages/user/WishlistPage'),
    'Wishlist'
  ),
  OrderHistoryPage: createRouteComponent(
    () => import('../pages/user/OrderHistoryPage'),
    'OrderHistory'
  ),

  // Admin pages
  AdminDashboard: createRouteComponent(
    () => import('../pages/admin/AdminDashboard'),
    'AdminDashboard'
  ),

  // Advanced features
  EnhancedWishlist: createRouteComponent(
    () => import('../pages/EnhancedWishlist'),
    'EnhancedWishlist'
  ),
  AdvancedSearch: createRouteComponent(
    () => import('../pages/AdvancedSearch'),
    'AdvancedSearch'
  ),
  SocialFeatures: createRouteComponent(
    () => import('../pages/SocialFeatures'),
    'SocialFeatures'
  ),

  // Mobile pages
  MobileProductDetail: createRouteComponent(
    () => import('../pages/MobileProductDetail'),
    'MobileProductDetail'
  ),
  MobileCart: createRouteComponent(
    () => import('../pages/MobileCart'),
    'MobileCart'
  ),
  MobileCheckout: createRouteComponent(
    () => import('../pages/MobileCheckout'),
    'MobileCheckout'
  ),
  MobileShop: createRouteComponent(
    () => import('../pages/MobileShop'),
    'MobileShop'
  )
};

// Component-level lazy loading for heavy components
export const LazyComponents = {
  // Heavy UI components
  DataTable: createLazyComponent(
    () => import('../components/ui/DataTable'),
    <LoadingSpinner size="small" />,
    'DataTable'
  ),
  Chart: createLazyComponent(
    () => import('../components/ui/Chart'),
    <div className="h-64 bg-gray-100 rounded animate-pulse" />,
    'Chart'
  ),
  VideoPlayer: createLazyComponent(
    () => import('../components/ui/VideoPlayer'),
    <div className="aspect-video bg-gray-200 rounded flex items-center justify-center">
      <LoadingSpinner />
    </div>,
    'VideoPlayer'
  ),
  ImageGallery: createLazyComponent(
    () => import('../components/ui/ImageGallery'),
    <div className="grid grid-cols-2 gap-2">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="aspect-square bg-gray-200 rounded animate-pulse" />
      ))}
    </div>,
    'ImageGallery'
  )
};

// Resource preloading utility
export class ResourcePreloader {
  constructor() {
    this.preloadedResources = new Set();
    this.preloadQueue = [];
    this.isProcessing = false;
  }

  // Preload critical resources
  preloadCritical() {
    // Preload homepage and core components
    this.preload([
      () => import('../pages/HomePage'),
      () => import('../components/layout/Header'),
      () => import('../components/layout/Footer')
    ]);
  }

  // Preload resources based on user behavior
  preloadOnHover(importFn) {
    if (!this.preloadedResources.has(importFn)) {
      this.preloadedResources.add(importFn);
      importFn();
    }
  }

  // Preload resources on idle
  preloadOnIdle(importFns) {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => this.preload(importFns));
    } else {
      setTimeout(() => this.preload(importFns), 1000);
    }
  }

  // Preload multiple resources
  preload(importFns) {
    importFns.forEach(importFn => {
      if (!this.preloadedResources.has(importFn)) {
        this.preloadQueue.push(importFn);
        this.preloadedResources.add(importFn);
      }
    });

    if (!this.isProcessing) {
      this.processQueue();
    }
  }

  async processQueue() {
    this.isProcessing = true;

    while (this.preloadQueue.length > 0) {
      const importFn = this.preloadQueue.shift();
      try {
        await importFn();
        // Small delay to prevent blocking
        await new Promise(resolve => setTimeout(resolve, 10));
      } catch (error) {
        console.warn('Failed to preload resource:', error);
      }
    }

    this.isProcessing = false;
  }
}

// Global resource preloader instance
export const resourcePreloader = new ResourcePreloader();

// React hook for preloading
export const usePreload = () => {
  return {
    preload: resourcePreloader.preload.bind(resourcePreloader),
    preloadOnHover: resourcePreloader.preloadOnHover.bind(resourcePreloader),
    preloadOnIdle: resourcePreloader.preloadOnIdle.bind(resourcePreloader)
  };
};

// HOC for preloading on component mount
export const withPreload = (WrappedComponent, preloadFns) => {
  return function PreloadComponent(props) {
    React.useEffect(() => {
      resourcePreloader.preloadOnIdle(preloadFns);
    }, []);

    return <WrappedComponent {...props} />;
  };
};

// Initialize critical preloading
if (typeof window !== 'undefined') {
  // Preload critical resources after initial load
  window.addEventListener('load', () => {
    setTimeout(() => {
      resourcePreloader.preloadCritical();
    }, 2000);
  });
}

export default {
  createLazyComponent,
  createRouteComponent,
  LazyPages,
  LazyComponents,
  preloadComponent,
  resourcePreloader,
  usePreload,
  withPreload
};