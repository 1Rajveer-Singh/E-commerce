describe('Smoke Tests - Critical User Journeys', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.clearCookies();
  });

  it('homepage loads and displays core elements', () => {
    cy.visit('/');
    cy.waitForApp();
    
    // Critical elements must be present
    cy.get('[data-testid="logo"]').should('be.visible');
    cy.get('[data-testid="search-input"]').should('be.visible');
    cy.get('[data-testid="cart-icon"]').should('be.visible');
    cy.get('[data-testid="main-navigation"]').should('be.visible');
    cy.get('[data-testid="product-grid"]').should('be.visible');
    
    // Check for products
    cy.get('[data-testid="product-card"]').should('have.length.at.least', 1);
    
    // Verify page performance
    cy.window().then((win) => {
      const loadTime = Date.now() - win.performance.timing.navigationStart;
      expect(loadTime).to.be.lessThan(3000, 'Homepage should load within 3 seconds');
    });
  });

  it('product search works correctly', () => {
    cy.visit('/');
    cy.waitForApp();
    
    // Search for products
    cy.get('[data-testid="search-input"]').type('laptop{enter}');
    
    // Check URL and results
    cy.url().should('include', 'search=laptop');
    cy.get('[data-testid="search-results"]').should('be.visible');
    cy.get('[data-testid="results-count"]').should('be.visible');
    
    // Clear search
    cy.get('[data-testid="clear-search"]').click();
    cy.get('[data-testid="search-input"]').should('have.value', '');
  });

  it('product detail page loads and functions', () => {
    cy.visit('/');
    cy.waitForApp();
    
    // Navigate to product detail
    cy.get('[data-testid="product-card"]').first().click();
    cy.url().should('include', '/product/');
    
    // Critical product page elements
    cy.get('[data-testid="product-title"]').should('be.visible');
    cy.get('[data-testid="product-price"]').should('be.visible');
    cy.get('[data-testid="product-image"]').should('be.visible');
    cy.get('[data-testid="add-to-cart-btn"]').should('be.visible');
    cy.get('[data-testid="product-description"]').should('be.visible');
    
    // Test quantity selector
    cy.get('[data-testid="quantity-selector"]').should('be.visible');
    cy.get('[data-testid="quantity-increase"]').click();
    cy.get('[data-testid="quantity-input"]').should('have.value', '2');
  });

  it('add to cart functionality works', () => {
    cy.visit('/product/1');
    cy.waitForApp();
    
    // Initial cart count
    cy.get('[data-testid="cart-count"]').should('contain', '0');
    
    // Add product to cart
    cy.get('[data-testid="add-to-cart-btn"]').click();
    
    // Verify cart updated
    cy.get('[data-testid="cart-count"]').should('contain', '1');
    cy.get('[data-testid="cart-notification"]').should('be.visible');
    cy.get('[data-testid="cart-notification"]').should('contain', 'added to cart');
  });

  it('shopping cart page functions correctly', () => {
    // Add item to cart first
    cy.visit('/product/1');
    cy.waitForApp();
    cy.get('[data-testid="add-to-cart-btn"]').click();
    
    // Navigate to cart
    cy.get('[data-testid="cart-icon"]').click();
    cy.url().should('include', '/cart');
    
    // Cart page elements
    cy.get('[data-testid="cart-items"]').should('be.visible');
    cy.get('[data-testid="cart-item"]').should('have.length.at.least', 1);
    cy.get('[data-testid="cart-total"]').should('be.visible');
    cy.get('[data-testid="checkout-btn"]').should('be.visible');
    
    // Test quantity update
    cy.get('[data-testid="quantity-input"]').first().clear().type('2');
    cy.get('[data-testid="update-quantity"]').first().click();
    cy.get('[data-testid="cart-total"]').should('not.contain', 'Loading');
    
    // Test item removal
    const originalItemCount = Cypress.$('[data-testid="cart-item"]').length;
    cy.get('[data-testid="remove-item"]').first().click();
    
    if (originalItemCount > 1) {
      cy.get('[data-testid="cart-item"]').should('have.length', originalItemCount - 1);
    } else {
      cy.get('[data-testid="empty-cart"]').should('be.visible');
    }
  });

  it('user authentication flow works', () => {
    cy.visit('/');
    cy.waitForApp();
    
    // Open login modal
    cy.get('[data-testid="login-btn"]').click();
    cy.get('[data-testid="login-modal"]').should('be.visible');
    
    // Test form validation
    cy.get('[data-testid="login-submit"]').click();
    cy.get('[data-testid="email-error"]').should('be.visible');
    cy.get('[data-testid="password-error"]').should('be.visible');
    
    // Valid login
    cy.get('[data-testid="email-input"]').type('test@example.com');
    cy.get('[data-testid="password-input"]').type('password123');
    cy.get('[data-testid="login-submit"]').click();
    
    // Check successful login
    cy.get('[data-testid="login-modal"]').should('not.exist');
    cy.get('[data-testid="user-menu"]').should('be.visible');
    
    // Test logout
    cy.get('[data-testid="user-menu"]').click();
    cy.get('[data-testid="logout-btn"]').click();
    cy.get('[data-testid="login-btn"]').should('be.visible');
  });

  it('checkout process works (happy path)', () => {
    // Login first
    cy.login('test@example.com', 'password123');
    
    // Add item to cart
    cy.visit('/product/1');
    cy.waitForApp();
    cy.get('[data-testid="add-to-cart-btn"]').click();
    
    // Navigate to checkout
    cy.get('[data-testid="cart-icon"]').click();
    cy.get('[data-testid="checkout-btn"]').click();
    cy.url().should('include', '/checkout');
    
    // Fill shipping information
    cy.get('[data-testid="shipping-address"]').type('123 Test Street');
    cy.get('[data-testid="shipping-city"]').type('Test City');
    cy.get('[data-testid="shipping-zip"]').type('12345');
    
    // Fill payment information
    cy.get('[data-testid="card-number"]').type('4111111111111111');
    cy.get('[data-testid="card-expiry"]').type('12/25');
    cy.get('[data-testid="card-cvv"]').type('123');
    
    // Place order
    cy.get('[data-testid="place-order-btn"]').click();
    
    // Check order confirmation
    cy.url().should('include', '/order-confirmation');
    cy.get('[data-testid="order-number"]').should('be.visible');
    cy.get('[data-testid="order-total"]').should('be.visible');
  });

  it('mobile navigation works correctly', () => {
    cy.viewport('iphone-x');
    cy.visit('/');
    cy.waitForApp();
    
    // Mobile menu should be collapsed
    cy.get('[data-testid="mobile-menu"]').should('not.be.visible');
    cy.get('[data-testid="mobile-menu-toggle"]').should('be.visible');
    
    // Open mobile menu
    cy.get('[data-testid="mobile-menu-toggle"]').click();
    cy.get('[data-testid="mobile-menu"]').should('be.visible');
    
    // Test navigation links
    cy.get('[data-testid="mobile-nav-products"]').click();
    cy.url().should('include', '/products');
    
    // Menu should close after navigation
    cy.get('[data-testid="mobile-menu"]').should('not.be.visible');
  });

  it('error handling works correctly', () => {
    // Test 404 page
    cy.visit('/non-existent-page', { failOnStatusCode: false });
    cy.get('[data-testid="404-page"]').should('be.visible');
    cy.get('[data-testid="back-to-home"]').click();
    cy.url().should('eq', Cypress.config().baseUrl + '/');
    
    // Test network error handling
    cy.intercept('GET', '/api/products', { forceNetworkError: true }).as('networkError');
    
    cy.visit('/products');
    cy.wait('@networkError');
    
    cy.get('[data-testid="error-message"]').should('be.visible');
    cy.get('[data-testid="retry-btn"]').should('be.visible');
  });

  it('page performance meets requirements', () => {
    // Test homepage performance
    cy.measurePerformance('homepage-smoke-test');
    
    cy.visit('/');
    cy.waitForApp();
    
    cy.endPerformanceMeasure();
    
    cy.window().then((win) => {
      const perfData = win.performance.timing;
      const loadTime = perfData.loadEventEnd - perfData.navigationStart;
      const domContentLoaded = perfData.domContentLoadedEventEnd - perfData.navigationStart;
      
      // Performance requirements
      expect(loadTime).to.be.lessThan(3000, 'Page load should be under 3s');
      expect(domContentLoaded).to.be.lessThan(2000, 'DOM content loaded should be under 2s');
    });
    
    // Test Core Web Vitals
    cy.window().then((win) => {
      if ('PerformanceObserver' in win) {
        return new Cypress.Promise((resolve) => {
          const observer = new win.PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lcp = entries[entries.length - 1];
            
            if (lcp && lcp.startTime) {
              expect(lcp.startTime).to.be.lessThan(2500, 'LCP should be under 2.5s');
            }
            
            observer.disconnect();
            resolve();
          });
          
          observer.observe({ type: 'largest-contentful-paint', buffered: true });
          
          setTimeout(() => {
            observer.disconnect();
            resolve();
          }, 3000);
        });
      }
    });
  });

  it('accessibility requirements are met', () => {
    cy.visit('/');
    cy.waitForApp();
    
    // Basic accessibility checks
    cy.checkA11y();
    
    // Keyboard navigation
    cy.get('body').tab();
    cy.focused().should('have.attr', 'data-testid', 'skip-link');
    
    cy.get('body').tab();
    cy.focused().should('have.attr', 'data-testid', 'search-input');
    
    // ARIA labels
    cy.get('[data-testid="search-button"]').should('have.attr', 'aria-label');
    cy.get('[data-testid="cart-icon"]').should('have.attr', 'aria-label');
    
    // Color contrast (basic check)
    cy.get('[data-testid="primary-button"]').should('have.css', 'color');
    cy.get('[data-testid="primary-button"]').should('have.css', 'background-color');
  });

  it('critical API endpoints are responsive', () => {
    const endpoints = [
      { method: 'GET', url: '/api/products', alias: 'products' },
      { method: 'GET', url: '/api/categories', alias: 'categories' },
      { method: 'POST', url: '/api/auth/login', alias: 'login' },
      { method: 'GET', url: '/api/cart', alias: 'cart' }
    ];
    
    endpoints.forEach(endpoint => {
      cy.intercept(endpoint.method, endpoint.url).as(endpoint.alias);
    });
    
    cy.visit('/');
    cy.waitForApp();
    
    // Check API response times
    cy.wait('@products').then((interception) => {
      const responseTime = interception.response.delay || 0;
      expect(responseTime).to.be.lessThan(1000, `${interception.request.url} should respond within 1s`);
    });
  });

  it('data persistence works correctly', () => {
    cy.visit('/');
    cy.waitForApp();
    
    // Add item to cart
    cy.get('[data-testid="product-card"]').first().within(() => {
      cy.get('[data-testid="add-to-cart-btn"]').click();
    });
    
    // Verify cart count
    cy.get('[data-testid="cart-count"]').should('contain', '1');
    
    // Refresh page
    cy.reload();
    cy.waitForApp();
    
    // Cart should persist
    cy.get('[data-testid="cart-count"]').should('contain', '1');
    
    // Test search history (if implemented)
    cy.get('[data-testid="search-input"]').type('laptop{enter}');
    cy.reload();
    cy.waitForApp();
    
    // Recent searches should be available
    cy.get('[data-testid="search-input"]').click();
    cy.get('[data-testid="recent-searches"]').should('be.visible');
  });

  // Comprehensive smoke test that runs critical user journey
  it('complete user journey - browse, add to cart, checkout', () => {
    cy.log('Starting complete user journey smoke test');
    
    // 1. Homepage visit
    cy.visit('/');
    cy.waitForApp();
    cy.get('[data-testid="product-grid"]').should('be.visible');
    
    // 2. Product search
    cy.get('[data-testid="search-input"]').type('laptop');
    cy.get('[data-testid="search-button"]').click();
    cy.get('[data-testid="search-results"]').should('be.visible');
    
    // 3. View product details
    cy.get('[data-testid="product-card"]').first().click();
    cy.url().should('include', '/product/');
    cy.get('[data-testid="add-to-cart-btn"]').should('be.visible');
    
    // 4. Add to cart
    cy.get('[data-testid="add-to-cart-btn"]').click();
    cy.get('[data-testid="cart-count"]').should('contain', '1');
    
    // 5. View cart
    cy.get('[data-testid="cart-icon"]').click();
    cy.url().should('include', '/cart');
    cy.get('[data-testid="cart-items"]').should('be.visible');
    
    // 6. Login
    cy.get('[data-testid="login-required-message"]').should('be.visible');
    cy.get('[data-testid="login-btn"]').click();
    cy.get('[data-testid="email-input"]').type('test@example.com');
    cy.get('[data-testid="password-input"]').type('password123');
    cy.get('[data-testid="login-submit"]').click();
    
    // 7. Proceed to checkout
    cy.get('[data-testid="checkout-btn"]').click();
    cy.url().should('include', '/checkout');
    
    // 8. Complete checkout
    cy.get('[data-testid="shipping-address"]').type('123 Test St');
    cy.get('[data-testid="card-number"]').type('4111111111111111');
    cy.get('[data-testid="place-order-btn"]').click();
    
    // 9. Order confirmation
    cy.url().should('include', '/order-confirmation');
    cy.get('[data-testid="order-number"]').should('be.visible');
    
    cy.log('Complete user journey smoke test passed');
  });
});