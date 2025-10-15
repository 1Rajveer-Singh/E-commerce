// Import Cypress commands
import './commands';

// Import cypress-axe for accessibility testing
import 'cypress-axe';

// Import custom commands
import './commands/auth';
import './commands/cart';
import './commands/products';

// Global configuration
Cypress.on('uncaught:exception', (err, runnable) => {
  // Prevent Cypress from failing on unhandled errors
  // that we expect in development
  if (err.message.includes('ResizeObserver loop limit exceeded')) {
    return false;
  }
  if (err.message.includes('Non-Error promise rejection captured')) {
    return false;
  }
  return true;
});

// Performance monitoring
beforeEach(() => {
  // Clear performance marks before each test
  cy.window().then((win) => {
    if (win.performance && win.performance.clearMarks) {
      win.performance.clearMarks();
    }
  });
  
  // Set up performance monitoring
  cy.window().then((win) => {
    win.__cypressPerformance = {
      navigationStart: Date.now(),
      marks: []
    };
  });
});

// Accessibility testing setup
beforeEach(() => {
  cy.injectAxe();
});

// Network stubbing for consistent testing
beforeEach(() => {
  // Intercept API calls with fixtures
  cy.intercept('GET', '/api/products*', { fixture: 'products.json' }).as('getProducts');
  cy.intercept('GET', '/api/categories', { fixture: 'categories.json' }).as('getCategories');
  cy.intercept('POST', '/api/auth/login', { fixture: 'auth/login.json' }).as('login');
  cy.intercept('POST', '/api/auth/register', { fixture: 'auth/register.json' }).as('register');
  cy.intercept('GET', '/api/cart', { fixture: 'cart.json' }).as('getCart');
  cy.intercept('POST', '/api/cart/add', { fixture: 'cart.json' }).as('addToCart');
});

// Responsive testing helpers
Cypress.Commands.add('testResponsive', (callback) => {
  const viewports = [
    { width: 375, height: 667, name: 'mobile' },
    { width: 768, height: 1024, name: 'tablet' },
    { width: 1280, height: 720, name: 'desktop' }
  ];

  viewports.forEach(viewport => {
    cy.viewport(viewport.width, viewport.height);
    cy.log(`Testing on ${viewport.name}: ${viewport.width}x${viewport.height}`);
    callback(viewport);
  });
});

// Performance testing helpers
Cypress.Commands.add('measurePerformance', (label) => {
  cy.window().then((win) => {
    const start = Date.now();
    return cy.wrap({ startTime: start, label }).as('performanceStart');
  });
});

Cypress.Commands.add('endPerformanceMeasure', function() {
  const { startTime, label } = this.performanceStart;
  const endTime = Date.now();
  const duration = endTime - startTime;
  
  cy.log(`Performance: ${label} took ${duration}ms`);
  
  // Assert reasonable performance thresholds
  if (label.includes('page-load')) {
    expect(duration).to.be.lessThan(3000); // Page loads under 3s
  } else if (label.includes('navigation')) {
    expect(duration).to.be.lessThan(1000); // Navigation under 1s
  }
});

// Visual regression testing setup (if using percy or similar)
beforeEach(() => {
  // Disable animations for consistent screenshots
  cy.window().then((win) => {
    const style = win.document.createElement('style');
    style.textContent = `
      *, *::before, *::after {
        animation-duration: 0s !important;
        animation-delay: 0s !important;
        transition-duration: 0s !important;
        transition-delay: 0s !important;
      }
    `;
    win.document.head.appendChild(style);
  });
});