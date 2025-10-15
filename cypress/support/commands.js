// Custom Cypress commands for common testing actions

// Authentication commands
Cypress.Commands.add('login', (email = 'test@example.com', password = 'password123') => {
  cy.session([email, password], () => {
    cy.visit('/login');
    cy.get('[data-testid="email-input"]').type(email);
    cy.get('[data-testid="password-input"]').type(password);
    cy.get('[data-testid="login-submit"]').click();
    cy.url().should('not.include', '/login');
    cy.window().its('localStorage.token').should('exist');
  });
});

Cypress.Commands.add('logout', () => {
  cy.window().then((win) => {
    win.localStorage.removeItem('token');
    win.localStorage.removeItem('user');
  });
  cy.visit('/');
});

// Navigation commands
Cypress.Commands.add('navigateToProduct', (productId) => {
  cy.visit(`/product/${productId}`);
  cy.wait('@getProduct');
  cy.get('[data-testid="product-title"]').should('be.visible');
});

Cypress.Commands.add('navigateToCart', () => {
  cy.get('[data-testid="cart-icon"]').click();
  cy.url().should('include', '/cart');
  cy.get('[data-testid="cart-page"]').should('be.visible');
});

// Product interaction commands
Cypress.Commands.add('addProductToCart', (productId, quantity = 1) => {
  cy.navigateToProduct(productId);
  
  if (quantity > 1) {
    cy.get('[data-testid="quantity-select"]').select(quantity.toString());
  }
  
  cy.get('[data-testid="add-to-cart-btn"]').click();
  cy.get('[data-testid="cart-notification"]').should('be.visible');
  cy.wait('@addToCart');
});

Cypress.Commands.add('addProductToWishlist', (productId) => {
  cy.navigateToProduct(productId);
  cy.get('[data-testid="wishlist-btn"]').click();
  cy.get('[data-testid="wishlist-notification"]').should('be.visible');
});

// Form interaction commands
Cypress.Commands.add('fillCheckoutForm', (customerData) => {
  const {
    firstName = 'John',
    lastName = 'Doe',
    email = 'john.doe@example.com',
    phone = '1234567890',
    address = '123 Main St',
    city = 'New York',
    state = 'NY',
    zipCode = '10001',
    country = 'United States'
  } = customerData || {};

  cy.get('[data-testid="first-name-input"]').type(firstName);
  cy.get('[data-testid="last-name-input"]').type(lastName);
  cy.get('[data-testid="email-input"]').type(email);
  cy.get('[data-testid="phone-input"]').type(phone);
  cy.get('[data-testid="address-input"]').type(address);
  cy.get('[data-testid="city-input"]').type(city);
  cy.get('[data-testid="state-select"]').select(state);
  cy.get('[data-testid="zip-input"]').type(zipCode);
  cy.get('[data-testid="country-select"]').select(country);
});

Cypress.Commands.add('fillPaymentForm', (paymentData) => {
  const {
    cardNumber = '4111111111111111',
    expiryMonth = '12',
    expiryYear = '2025',
    cvv = '123',
    nameOnCard = 'John Doe'
  } = paymentData || {};

  cy.get('[data-testid="card-number-input"]').type(cardNumber);
  cy.get('[data-testid="expiry-month-select"]').select(expiryMonth);
  cy.get('[data-testid="expiry-year-select"]').select(expiryYear);
  cy.get('[data-testid="cvv-input"]').type(cvv);
  cy.get('[data-testid="name-on-card-input"]').type(nameOnCard);
});

// Search and filtering commands
Cypress.Commands.add('searchProducts', (query) => {
  cy.get('[data-testid="search-input"]').type(`${query}{enter}`);
  cy.wait('@getProducts');
  cy.url().should('include', `search=${encodeURIComponent(query)}`);
});

Cypress.Commands.add('filterByCategory', (category) => {
  cy.get(`[data-testid="category-filter-${category}"]`).click();
  cy.wait('@getProducts');
  cy.url().should('include', `category=${category}`);
});

Cypress.Commands.add('filterByPriceRange', (minPrice, maxPrice) => {
  cy.get('[data-testid="min-price-input"]').clear().type(minPrice.toString());
  cy.get('[data-testid="max-price-input"]').clear().type(maxPrice.toString());
  cy.get('[data-testid="apply-filters-btn"]').click();
  cy.wait('@getProducts');
});

// Accessibility testing commands
Cypress.Commands.add('checkA11y', (context, options) => {
  cy.checkA11y(context, options, (violations) => {
    violations.forEach((violation) => {
      cy.log(`Accessibility violation: ${violation.id}`);
      cy.log(violation.description);
      cy.log(`Impact: ${violation.impact}`);
    });
  });
});

Cypress.Commands.add('testKeyboardNavigation', () => {
  // Test tab navigation
  cy.get('body').tab();
  cy.focused().should('be.visible');
  
  // Test arrow key navigation for menus
  cy.get('[data-testid="main-menu"]').within(() => {
    cy.get('[role="menuitem"]').first().focus();
    cy.focused().trigger('keydown', { key: 'ArrowDown' });
    cy.focused().should('not.equal', cy.get('[role="menuitem"]').first());
  });
});

// Performance testing commands
Cypress.Commands.add('measurePageLoad', () => {
  cy.window().then((win) => {
    // Use Navigation Timing API
    const perfData = win.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    
    cy.log(`Page load time: ${pageLoadTime}ms`);
    expect(pageLoadTime).to.be.lessThan(3000);
  });
});

Cypress.Commands.add('measureImageLoadTimes', () => {
  cy.window().then((win) => {
    const images = Array.from(win.document.images);
    const slowImages = images.filter(img => {
      return img.complete && img.naturalWidth === 0;
    });
    
    expect(slowImages.length).to.equal(0, 'All images should load successfully');
  });
});

// Error handling commands
Cypress.Commands.add('handleNetworkError', (statusCode = 500) => {
  cy.intercept('GET', '/api/**', {
    statusCode,
    body: { message: 'Server Error' }
  }).as('networkError');
});

Cypress.Commands.add('simulateSlowNetwork', () => {
  cy.intercept('GET', '/api/**', (req) => {
    // Add delay to simulate slow network
    req.reply((res) => {
      res.delay(2000);
    });
  }).as('slowNetwork');
});

// Visual testing commands (for screenshot comparison)
Cypress.Commands.add('matchImageSnapshot', (name) => {
  cy.screenshot(name, { capture: 'viewport' });
});

Cypress.Commands.add('compareSnapshot', (name, threshold = 0.2) => {
  cy.matchImageSnapshot(name);
  // Additional comparison logic would go here
  // This is a placeholder for actual visual regression testing
});

// Mobile-specific commands
Cypress.Commands.add('swipe', (direction, element = 'body') => {
  const directions = {
    left: { startX: 0.8, endX: 0.2 },
    right: { startX: 0.2, endX: 0.8 },
    up: { startY: 0.8, endY: 0.2 },
    down: { startY: 0.2, endY: 0.8 }
  };
  
  const swipeConfig = directions[direction];
  
  cy.get(element)
    .trigger('touchstart', { 
      touches: [{ clientX: swipeConfig.startX * Cypress.config('viewportWidth'), 
                  clientY: swipeConfig.startY * Cypress.config('viewportHeight') }] 
    })
    .trigger('touchmove', { 
      touches: [{ clientX: swipeConfig.endX * Cypress.config('viewportWidth'), 
                  clientY: swipeConfig.endY * Cypress.config('viewportHeight') }] 
    })
    .trigger('touchend');
});

// Data testing commands
Cypress.Commands.add('seedDatabase', () => {
  cy.exec('npm run seed:test-data');
});

Cypress.Commands.add('resetDatabase', () => {
  cy.exec('npm run db:reset');
});

// Local storage helpers
Cypress.Commands.add('preserveSession', () => {
  Cypress.Cookies.preserveOnce('session');
  cy.window().then((win) => {
    win.sessionStorage.clear = cy.stub();
    win.localStorage.clear = cy.stub();
  });
});

// Wait for application to be ready
Cypress.Commands.add('waitForApp', () => {
  cy.get('[data-testid="app-loaded"]', { timeout: 10000 }).should('exist');
  cy.window().its('__APP_READY__').should('equal', true);
});