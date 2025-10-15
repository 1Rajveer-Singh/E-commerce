import { onCLS, onINP, onFCP, onLCP, onTTFB } from 'web-vitals';

// Performance monitoring configuration
const PERFORMANCE_CONFIG = {
  endpoint: '/api/analytics/performance',
  sampleRate: 0.1, // Sample 10% of sessions
  enableInDevelopment: false,
  enableConsoleLogging: true
};

class PerformanceMonitor {
  constructor(config = PERFORMANCE_CONFIG) {
    this.config = config;
    this.metrics = new Map();
    this.initialized = false;
    
    if (this.shouldMonitor()) {
      this.init();
    }
  }

  shouldMonitor() {
    const isDevelopment = process.env.NODE_ENV === 'development';
    const shouldSample = Math.random() < this.config.sampleRate;
    
    return (isDevelopment && this.config.enableInDevelopment) || 
           (!isDevelopment && shouldSample);
  }

  init() {
    if (this.initialized) return;
    
    this.initialized = true;
    this.startPerformanceObserver();
    this.monitorWebVitals();
    this.monitorResourceLoading();
    this.monitorUserInteractions();
    
    // Send metrics when page is about to unload
    window.addEventListener('beforeunload', () => {
      this.sendMetrics();
    });
    
    // Send metrics periodically
    setInterval(() => {
      this.sendMetrics();
    }, 30000); // Every 30 seconds
  }

  startPerformanceObserver() {
    if (!('PerformanceObserver' in window)) return;

    // Monitor Long Tasks
    try {
      const longTaskObserver = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          this.recordMetric('long-task', {
            duration: entry.duration,
            startTime: entry.startTime,
            name: entry.name
          });
        });
      });
      longTaskObserver.observe({ entryTypes: ['longtask'] });
    } catch (e) {
      console.warn('Long task observer not supported:', e);
    }

    // Monitor Layout Shifts
    try {
      const layoutShiftObserver = new PerformanceObserver((list) => {
        let clsValue = 0;
        list.getEntries().forEach((entry) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        });
        if (clsValue > 0) {
          this.recordMetric('layout-shift', { value: clsValue });
        }
      });
      layoutShiftObserver.observe({ entryTypes: ['layout-shift'] });
    } catch (e) {
      console.warn('Layout shift observer not supported:', e);
    }

    // Monitor Largest Contentful Paint
    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        this.recordMetric('lcp-detailed', {
          startTime: lastEntry.startTime,
          size: lastEntry.size,
          element: lastEntry.element?.tagName || 'unknown'
        });
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
      console.warn('LCP observer not supported:', e);
    }
  }

  monitorWebVitals() {
    // Cumulative Layout Shift
    onCLS((metric) => {
      this.recordMetric('cls', metric);
    });

    // Interaction to Next Paint (replaces FID)
    onINP((metric) => {
      this.recordMetric('inp', metric);
    });

    // First Contentful Paint
    onFCP((metric) => {
      this.recordMetric('fcp', metric);
    });

    // Largest Contentful Paint
    onLCP((metric) => {
      this.recordMetric('lcp', metric);
    });

    // Time to First Byte
    onTTFB((metric) => {
      this.recordMetric('ttfb', metric);
    });
  }

  monitorResourceLoading() {
    if (!('PerformanceObserver' in window)) return;

    const resourceObserver = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        if (entry.initiatorType) {
          this.recordMetric('resource-load', {
            name: entry.name,
            type: entry.initiatorType,
            duration: entry.duration,
            transferSize: entry.transferSize || 0,
            encodedBodySize: entry.encodedBodySize || 0,
            decodedBodySize: entry.decodedBodySize || 0
          });
        }
      });
    });

    try {
      resourceObserver.observe({ entryTypes: ['resource'] });
    } catch (e) {
      console.warn('Resource observer not supported:', e);
    }
  }

  monitorUserInteractions() {
    // Track clicks and their response times
    let interactionStart = null;
    
    document.addEventListener('pointerdown', () => {
      interactionStart = performance.now();
    });

    document.addEventListener('click', (event) => {
      if (interactionStart) {
        const interactionTime = performance.now() - interactionStart;
        this.recordMetric('user-interaction', {
          type: 'click',
          duration: interactionTime,
          target: event.target?.tagName || 'unknown'
        });
        interactionStart = null;
      }
    });

    // Track scroll performance
    let isScrolling = false;
    let scrollStart = null;
    
    document.addEventListener('scroll', () => {
      if (!isScrolling) {
        isScrolling = true;
        scrollStart = performance.now();
        
        requestIdleCallback(() => {
          if (scrollStart) {
            const scrollDuration = performance.now() - scrollStart;
            this.recordMetric('scroll-performance', {
              duration: scrollDuration
            });
            scrollStart = null;
            isScrolling = false;
          }
        });
      }
    });
  }

  recordMetric(name, data) {
    const timestamp = Date.now();
    const metric = {
      name,
      timestamp,
      data,
      url: window.location.pathname,
      userAgent: navigator.userAgent,
      connection: this.getConnectionInfo()
    };

    if (!this.metrics.has(name)) {
      this.metrics.set(name, []);
    }
    
    this.metrics.get(name).push(metric);

    if (this.config.enableConsoleLogging) {
      console.log(`Performance Metric [${name}]:`, data);
    }
  }

  getConnectionInfo() {
    if ('connection' in navigator) {
      const conn = navigator.connection;
      return {
        effectiveType: conn.effectiveType,
        downlink: conn.downlink,
        rtt: conn.rtt,
        saveData: conn.saveData
      };
    }
    return null;
  }

  async sendMetrics() {
    if (this.metrics.size === 0) return;

    const metricsToSend = {};
    this.metrics.forEach((value, key) => {
      metricsToSend[key] = value;
    });

    try {
      // Use sendBeacon for reliability during page unload
      if (navigator.sendBeacon) {
        const data = JSON.stringify(metricsToSend);
        const blob = new Blob([data], { type: 'application/json' });
        navigator.sendBeacon(this.config.endpoint, blob);
      } else {
        // Fallback to fetch
        await fetch(this.config.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(metricsToSend),
          keepalive: true
        });
      }

      // Clear sent metrics
      this.metrics.clear();
    } catch (error) {
      console.warn('Failed to send performance metrics:', error);
    }
  }

  // Manual metric recording
  startTimer(name) {
    return {
      end: () => {
        const duration = performance.now() - performance.now();
        this.recordMetric(`custom-${name}`, { duration });
      }
    };
  }

  // Mark important events
  mark(eventName) {
    if ('performance' in window && 'mark' in performance) {
      performance.mark(eventName);
    }
    this.recordMetric('custom-mark', { eventName, timestamp: performance.now() });
  }

  // Measure between marks
  measure(measureName, startMark, endMark) {
    if ('performance' in window && 'measure' in performance) {
      try {
        performance.measure(measureName, startMark, endMark);
        const measure = performance.getEntriesByName(measureName)[0];
        this.recordMetric('custom-measure', {
          name: measureName,
          duration: measure.duration,
          startTime: measure.startTime
        });
      } catch (e) {
        console.warn('Performance measure failed:', e);
      }
    }
  }
}

// Web Vitals reporting function
export const reportWebVitals = (onPerfEntry) => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    onCLS(onPerfEntry);
    onINP(onPerfEntry);
    onFCP(onPerfEntry);
    onLCP(onPerfEntry);
    onTTFB(onPerfEntry);
  }
};

// Create singleton instance
export const performanceMonitor = new PerformanceMonitor();

// React hook for performance monitoring
export const usePerformanceMonitoring = () => {
  const startTimer = (name) => performanceMonitor.startTimer(name);
  const mark = (eventName) => performanceMonitor.mark(eventName);
  const measure = (measureName, startMark, endMark) => 
    performanceMonitor.measure(measureName, startMark, endMark);

  return { startTimer, mark, measure };
};

// HOC for component performance monitoring
export const withPerformanceMonitoring = (WrappedComponent, componentName) => {
  return function PerformanceMonitoredComponent(props) {
    React.useEffect(() => {
      performanceMonitor.mark(`${componentName}-mount-start`);
      
      return () => {
        performanceMonitor.mark(`${componentName}-unmount`);
        performanceMonitor.measure(
          `${componentName}-lifecycle`,
          `${componentName}-mount-start`,
          `${componentName}-unmount`
        );
      };
    }, []);

    return React.createElement(WrappedComponent, props);
  };
};

export default performanceMonitor;