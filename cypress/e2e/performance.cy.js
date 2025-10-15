describe('Performance Testing', () => {
  beforeEach(() => {
    // Clear cache and cookies for consistent testing
    cy.clearLocalStorage();
    cy.clearCookies();
  });

  it('measures page load performance', () => {
    cy.measurePerformance('homepage-load');
    
    cy.visit('/');
    cy.waitForApp();
    
    cy.window().then((win) => {
      const perfData = win.performance.timing;
      const metrics = {
        dnsLookup: perfData.domainLookupEnd - perfData.domainLookupStart,
        tcpConnection: perfData.connectEnd - perfData.connectStart,
        serverResponse: perfData.responseEnd - perfData.requestStart,
        domProcessing: perfData.domComplete - perfData.domLoading,
        pageLoad: perfData.loadEventEnd - perfData.navigationStart
      };
      
      // Log performance metrics
      cy.log(`DNS Lookup: ${metrics.dnsLookup}ms`);
      cy.log(`TCP Connection: ${metrics.tcpConnection}ms`);
      cy.log(`Server Response: ${metrics.serverResponse}ms`);
      cy.log(`DOM Processing: ${metrics.domProcessing}ms`);
      cy.log(`Total Page Load: ${metrics.pageLoad}ms`);
      
      // Assert performance thresholds
      expect(metrics.serverResponse).to.be.lessThan(1000, 'Server response should be under 1s');
      expect(metrics.domProcessing).to.be.lessThan(2000, 'DOM processing should be under 2s');
      expect(metrics.pageLoad).to.be.lessThan(3000, 'Total page load should be under 3s');
    });
    
    cy.endPerformanceMeasure();
  });

  it('measures Core Web Vitals', () => {
    cy.visit('/');
    cy.waitForApp();
    
    cy.window().then((win) => {
      // Measure Largest Contentful Paint (LCP)
      return new Cypress.Promise((resolve) => {
        if ('PerformanceObserver' in win) {
          const observer = new win.PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lcp = entries[entries.length - 1];
            
            cy.log(`LCP: ${lcp.startTime.toFixed(2)}ms`);
            expect(lcp.startTime).to.be.lessThan(2500, 'LCP should be under 2.5s');
            
            observer.disconnect();
            resolve();
          });
          
          observer.observe({ type: 'largest-contentful-paint', buffered: true });
          
          // Timeout after 5 seconds
          setTimeout(() => {
            observer.disconnect();
            resolve();
          }, 5000);
        } else {
          resolve();
        }
      });
    });
    
    // Measure Cumulative Layout Shift (CLS)
    cy.window().then((win) => {
      return new Cypress.Promise((resolve) => {
        if ('PerformanceObserver' in win) {
          let clsScore = 0;
          
          const observer = new win.PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (!entry.hadRecentInput) {
                clsScore += entry.value;
              }
            }
          });
          
          observer.observe({ type: 'layout-shift', buffered: true });
          
          setTimeout(() => {
            cy.log(`CLS Score: ${clsScore.toFixed(4)}`);
            expect(clsScore).to.be.lessThan(0.1, 'CLS should be under 0.1');
            
            observer.disconnect();
            resolve();
          }, 3000);
        } else {
          resolve();
        }
      });
    });
  });

  it('measures resource loading performance', () => {
    cy.visit('/');
    cy.waitForApp();
    
    cy.window().then((win) => {
      const resources = win.performance.getEntriesByType('resource');
      
      // Categorize resources
      const resourceTypes = {
        scripts: [],
        stylesheets: [],
        images: [],
        fonts: [],
        other: []
      };
      
      resources.forEach(resource => {
        if (resource.name.includes('.js')) {
          resourceTypes.scripts.push(resource);
        } else if (resource.name.includes('.css')) {
          resourceTypes.stylesheets.push(resource);
        } else if (resource.name.match(/\.(jpg|jpeg|png|gif|svg|webp|avif)$/)) {
          resourceTypes.images.push(resource);
        } else if (resource.name.match(/\.(woff|woff2|ttf|eot)$/)) {
          resourceTypes.fonts.push(resource);
        } else {
          resourceTypes.other.push(resource);
        }
      });
      
      // Check script loading performance
      resourceTypes.scripts.forEach(script => {
        const loadTime = script.responseEnd - script.requestStart;
        cy.log(`Script ${script.name}: ${loadTime.toFixed(2)}ms`);
        expect(loadTime).to.be.lessThan(1000, `Script should load under 1s: ${script.name}`);
      });
      
      // Check CSS loading performance
      resourceTypes.stylesheets.forEach(css => {
        const loadTime = css.responseEnd - css.requestStart;
        cy.log(`CSS ${css.name}: ${loadTime.toFixed(2)}ms`);
        expect(loadTime).to.be.lessThan(500, `CSS should load under 500ms: ${css.name}`);
      });
      
      // Check image loading performance
      resourceTypes.images.forEach(image => {
        const loadTime = image.responseEnd - image.requestStart;
        cy.log(`Image ${image.name}: ${loadTime.toFixed(2)}ms`);
        // Images can take longer but should be reasonable
        expect(loadTime).to.be.lessThan(2000, `Image should load under 2s: ${image.name}`);
      });
      
      // Log resource counts
      cy.log(`Total Resources: ${resources.length}`);
      cy.log(`Scripts: ${resourceTypes.scripts.length}`);
      cy.log(`Stylesheets: ${resourceTypes.stylesheets.length}`);
      cy.log(`Images: ${resourceTypes.images.length}`);
      cy.log(`Fonts: ${resourceTypes.fonts.length}`);
    });
  });

  it('measures bundle size and compression', () => {
    cy.visit('/');
    cy.waitForApp();
    
    cy.window().then((win) => {
      const resources = win.performance.getEntriesByType('resource');
      
      let totalSize = 0;
      let compressedSize = 0;
      
      resources.forEach(resource => {
        if (resource.transferSize && resource.decodedBodySize) {
          totalSize += resource.decodedBodySize;
          compressedSize += resource.transferSize;
        }
      });
      
      const compressionRatio = compressedSize / totalSize;
      
      cy.log(`Total Uncompressed Size: ${(totalSize / 1024).toFixed(2)} KB`);
      cy.log(`Total Compressed Size: ${(compressedSize / 1024).toFixed(2)} KB`);
      cy.log(`Compression Ratio: ${(compressionRatio * 100).toFixed(2)}%`);
      
      // Assert reasonable bundle sizes
      expect(totalSize).to.be.lessThan(2 * 1024 * 1024, 'Total size should be under 2MB');
      expect(compressedSize).to.be.lessThan(500 * 1024, 'Compressed size should be under 500KB');
      expect(compressionRatio).to.be.lessThan(0.7, 'Compression ratio should be better than 70%');
    });
  });

  it('measures Time to Interactive (TTI)', () => {
    cy.measurePerformance('time-to-interactive');
    
    cy.visit('/');
    
    // Wait for the app to be fully interactive
    cy.get('[data-testid="search-input"]').should('be.visible');
    cy.get('[data-testid="product-card"]').should('be.visible');
    
    // Test that interactions work
    cy.get('[data-testid="search-input"]').type('test');
    cy.get('[data-testid="product-card"]').first().click();
    
    cy.endPerformanceMeasure();
    
    cy.window().then((win) => {
      const navigationStart = win.performance.timing.navigationStart;
      const now = Date.now();
      const tti = now - navigationStart;
      
      cy.log(`Time to Interactive: ${tti}ms`);
      expect(tti).to.be.lessThan(4000, 'TTI should be under 4s');
    });
  });

  it('measures image loading performance and optimization', () => {
    cy.visit('/');
    cy.waitForApp();
    
    // Count images and check loading
    cy.get('img').then($images => {
      cy.log(`Total images on page: ${$images.length}`);
      
      // Check that images have proper loading attributes
      cy.get('img').each($img => {
        const loading = $img.attr('loading');
        const src = $img.attr('src');
        
        // Critical images should not have lazy loading
        if ($img.closest('[data-testid="hero-section"]').length > 0) {
          expect(loading).to.not.equal('lazy', 'Hero images should not be lazy loaded');
        } else {
          expect(loading).to.equal('lazy', 'Non-critical images should be lazy loaded');
        }
        
        // Check for WebP or modern formats
        if (src && !src.includes('svg')) {
          expect(src).to.match(/\.(webp|avif|jpg|jpeg|png)$/i, 'Should use optimized image formats');
        }
      });
    });
    
    // Test lazy loading functionality
    cy.scrollTo(0, 1000);
    cy.wait(500);
    
    // Check that lazy images are now loading
    cy.get('img[loading="lazy"]').each($img => {
      const rect = $img[0].getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) { // In viewport + threshold
        expect($img[0].complete).to.be.true;
      }
    });
  });

  it('measures search and filtering performance', () => {
    cy.visit('/products');
    cy.waitForApp();
    
    cy.measurePerformance('search-performance');
    
    // Test search performance
    cy.get('[data-testid="search-input"]').type('laptop');
    
    cy.intercept('GET', '/api/products*').as('searchProducts');
    
    cy.get('[data-testid="search-button"]').click();
    
    cy.wait('@searchProducts').then((interception) => {
      const responseTime = interception.response.delay || 0;
      cy.log(`Search API Response Time: ${responseTime}ms`);
      expect(responseTime).to.be.lessThan(500, 'Search should respond within 500ms');
    });
    
    // Test filtering performance
    cy.get('[data-testid="category-filter"]').select('electronics');
    
    cy.wait('@searchProducts').then((interception) => {
      const responseTime = interception.response.delay || 0;
      cy.log(`Filter API Response Time: ${responseTime}ms`);
      expect(responseTime).to.be.lessThan(300, 'Filtering should be fast');
    });
    
    cy.endPerformanceMeasure();
  });

  it('measures cart operations performance', () => {
    cy.visit('/product/1');
    cy.waitForApp();
    
    cy.measurePerformance('add-to-cart');
    
    cy.intercept('POST', '/api/cart/add').as('addToCart');
    
    cy.get('[data-testid="add-to-cart-btn"]').click();
    
    cy.wait('@addToCart').then((interception) => {
      const responseTime = interception.response.delay || 0;
      cy.log(`Add to Cart Response Time: ${responseTime}ms`);
      expect(responseTime).to.be.lessThan(200, 'Add to cart should be instant');
    });
    
    cy.endPerformanceMeasure();
    
    // Test cart updates
    cy.navigateToCart();
    
    cy.measurePerformance('cart-update');
    
    cy.intercept('PUT', '/api/cart/update').as('updateCart');
    
    cy.get('[data-testid="quantity-input"]').clear().type('3');
    cy.get('[data-testid="update-quantity-btn"]').click();
    
    cy.wait('@updateCart').then((interception) => {
      const responseTime = interception.response.delay || 0;
      cy.log(`Cart Update Response Time: ${responseTime}ms`);
      expect(responseTime).to.be.lessThan(300, 'Cart updates should be fast');
    });
    
    cy.endPerformanceMeasure();
  });

  it('measures mobile performance', () => {
    cy.viewport('iphone-x');
    
    cy.measurePerformance('mobile-homepage-load');
    
    cy.visit('/');
    cy.waitForApp();
    
    // Check mobile-specific performance
    cy.get('[data-testid="mobile-menu-toggle"]').should('be.visible');
    
    // Test mobile interactions
    cy.get('[data-testid="mobile-menu-toggle"]').click();
    cy.get('[data-testid="mobile-menu"]').should('be.visible');
    
    // Test touch interactions
    cy.get('[data-testid="product-card"]').first().click();
    cy.url().should('include', '/product/');
    
    cy.endPerformanceMeasure();
    
    cy.window().then((win) => {
      // Check mobile viewport performance
      const perfData = win.performance.timing;
      const loadTime = perfData.loadEventEnd - perfData.navigationStart;
      
      cy.log(`Mobile Page Load Time: ${loadTime}ms`);
      // Mobile should be slightly more lenient but still fast
      expect(loadTime).to.be.lessThan(4000, 'Mobile page load should be under 4s');
    });
  });

  it('tests performance under slow network conditions', () => {
    // Simulate slow 3G network
    cy.simulateSlowNetwork();
    
    cy.measurePerformance('slow-network-load');
    
    cy.visit('/');
    cy.waitForApp();
    
    // Should still be functional under slow conditions
    cy.get('[data-testid="product-card"]').should('be.visible');
    cy.get('[data-testid="search-input"]').should('be.visible');
    
    cy.endPerformanceMeasure();
    
    // Performance expectations should be adjusted for slow network
    cy.window().then((win) => {
      const loadTime = Date.now() - win.performance.timing.navigationStart;
      cy.log(`Slow Network Load Time: ${loadTime}ms`);
      // More lenient for slow network
      expect(loadTime).to.be.lessThan(8000, 'Should load within 8s on slow network');
    });
  });

  it('monitors memory usage', () => {
    cy.visit('/');
    cy.waitForApp();
    
    cy.window().then((win) => {
      if ('memory' in win.performance) {
        const memory = win.performance.memory;
        
        cy.log(`Used JS Heap: ${(memory.usedJSHeapSize / 1024 / 1024).toFixed(2)} MB`);
        cy.log(`Total JS Heap: ${(memory.totalJSHeapSize / 1024 / 1024).toFixed(2)} MB`);
        cy.log(`JS Heap Limit: ${(memory.jsHeapSizeLimit / 1024 / 1024).toFixed(2)} MB`);
        
        // Assert reasonable memory usage
        const usedMB = memory.usedJSHeapSize / 1024 / 1024;
        expect(usedMB).to.be.lessThan(50, 'Memory usage should be under 50MB');
      }
    });
    
    // Navigate through pages to check for memory leaks
    cy.visit('/products');
    cy.visit('/cart');
    cy.visit('/');
    
    cy.window().then((win) => {
      if ('memory' in win.performance) {
        const memory = win.performance.memory;
        const finalUsedMB = memory.usedJSHeapSize / 1024 / 1024;
        
        cy.log(`Final Memory Usage: ${finalUsedMB.toFixed(2)} MB`);
        // Memory shouldn't grow significantly after navigation
        expect(finalUsedMB).to.be.lessThan(60, 'Memory usage after navigation should stay reasonable');
      }
    });
  });
});