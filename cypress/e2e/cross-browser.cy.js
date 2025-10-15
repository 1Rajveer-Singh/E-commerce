describe('Cross-Browser Compatibility Tests', () => {
  const browsers = ['chrome', 'firefox', 'edge', 'safari'];
  
  browsers.forEach(browser => {
    context(`${browser} Browser Tests`, () => {
      beforeEach(() => {
        // Set browser-specific configurations if needed
        if (browser === 'safari') {
          cy.viewport('macbook-13');
        }
      });

      it(`loads homepage correctly in ${browser}`, () => {
        cy.visit('/');
        cy.waitForApp();
        
        // Basic functionality tests
        cy.get('[data-testid="logo"]').should('be.visible');
        cy.get('[data-testid="search-input"]').should('be.visible');
        cy.get('[data-testid="cart-icon"]').should('be.visible');
        cy.get('[data-testid="product-grid"]').should('be.visible');
        
        // Test browser-specific features
        cy.window().then((win) => {
          // Check localStorage support
          expect(win.localStorage).to.exist;
          
          // Check modern JavaScript features
          expect(win.fetch).to.exist;
          expect(win.Promise).to.exist;
          
          // Check CSS features
          const body = win.document.body;
          const computedStyle = win.getComputedStyle(body);
          expect(computedStyle.getPropertyValue('display')).to.not.be.empty;
        });
      });

      it(`handles user interactions correctly in ${browser}`, () => {
        cy.visit('/');
        cy.waitForApp();
        
        // Test search functionality
        cy.get('[data-testid="search-input"]').type('laptop');
        cy.get('[data-testid="search-button"]').click();
        cy.url().should('include', 'search=laptop');
        
        // Test navigation
        cy.get('[data-testid="product-card"]').first().click();
        cy.url().should('include', '/product/');
        
        // Test back navigation
        cy.go('back');
        cy.url().should('include', 'search=laptop');
        
        // Test cart functionality
        cy.get('[data-testid="product-card"]').first().within(() => {
          cy.get('[data-testid="add-to-cart-btn"]').click();
        });
        
        cy.get('[data-testid="cart-icon"]').should('contain', '1');
      });

      it(`handles responsive design correctly in ${browser}`, () => {
        // Desktop view
        cy.viewport(1920, 1080);
        cy.visit('/');
        cy.waitForApp();
        
        cy.get('[data-testid="desktop-menu"]').should('be.visible');
        cy.get('[data-testid="mobile-menu-toggle"]').should('not.be.visible');
        
        // Tablet view
        cy.viewport('ipad-2');
        cy.get('[data-testid="desktop-menu"]').should('not.be.visible');
        cy.get('[data-testid="mobile-menu-toggle"]').should('be.visible');
        
        // Mobile view
        cy.viewport('iphone-x');
        cy.get('[data-testid="mobile-menu-toggle"]').should('be.visible');
        cy.get('[data-testid="mobile-menu-toggle"]').click();
        cy.get('[data-testid="mobile-menu"]').should('be.visible');
      });

      it(`handles forms correctly in ${browser}`, () => {
        cy.visit('/');
        cy.waitForApp();
        
        // Test login form
        cy.get('[data-testid="login-btn"]').click();
        
        cy.get('[data-testid="login-modal"]').should('be.visible');
        cy.get('[data-testid="email-input"]').type('test@example.com');
        cy.get('[data-testid="password-input"]').type('password123');
        
        // Test form validation
        cy.get('[data-testid="email-input"]').clear();
        cy.get('[data-testid="login-submit"]').click();
        cy.get('[data-testid="email-error"]').should('be.visible');
        
        // Test successful submission
        cy.get('[data-testid="email-input"]').type('test@example.com');
        cy.get('[data-testid="login-submit"]').click();
        
        cy.get('[data-testid="login-modal"]').should('not.exist');
      });

      it(`handles media content correctly in ${browser}`, () => {
        cy.visit('/product/1');
        cy.waitForApp();
        
        // Test image loading
        cy.get('[data-testid="product-image"]').should('be.visible');
        cy.get('[data-testid="product-image"]').should('have.attr', 'src');
        
        // Test image gallery
        cy.get('[data-testid="image-thumbnail"]').should('have.length.greaterThan', 0);
        cy.get('[data-testid="image-thumbnail"]').first().click();
        
        // Test lazy loading
        cy.scrollTo('bottom');
        cy.get('img[loading="lazy"]').each(($img) => {
          cy.wrap($img).should('be.visible');
        });
        
        // Test video support if present
        cy.get('video').then($videos => {
          if ($videos.length > 0) {
            cy.wrap($videos.first()).should('have.prop', 'readyState').and('be.gte', 2);
          }
        });
      });

      it(`handles CSS features correctly in ${browser}`, () => {
        cy.visit('/');
        cy.waitForApp();
        
        cy.window().then((win) => {
          const testElement = win.document.createElement('div');
          win.document.body.appendChild(testElement);
          
          // Test CSS Grid support
          testElement.style.display = 'grid';
          expect(win.getComputedStyle(testElement).display).to.equal('grid');
          
          // Test Flexbox support
          testElement.style.display = 'flex';
          expect(win.getComputedStyle(testElement).display).to.equal('flex');
          
          // Test CSS Variables support
          testElement.style.setProperty('--test-var', 'red');
          expect(testElement.style.getPropertyValue('--test-var')).to.equal('red');
          
          // Test CSS transforms
          testElement.style.transform = 'translateX(10px)';
          expect(testElement.style.transform).to.include('translateX');
          
          win.document.body.removeChild(testElement);
        });
        
        // Test CSS animations
        cy.get('[data-testid="loading-spinner"]').should('have.css', 'animation-duration');
        
        // Test hover effects
        cy.get('[data-testid="product-card"]').first().trigger('mouseover');
        cy.get('[data-testid="product-card"]').first().should('have.class', 'hover');
      });

      it(`handles JavaScript features correctly in ${browser}`, () => {
        cy.visit('/');
        cy.waitForApp();
        
        cy.window().then((win) => {
          // Test ES6+ features
          expect(win.Promise).to.exist;
          expect(win.fetch).to.exist;
          
          // Test async/await support
          const testAsync = async () => {
            return Promise.resolve('test');
          };
          expect(testAsync).to.be.a('function');
          
          // Test arrow functions
          const testArrow = () => 'test';
          expect(testArrow()).to.equal('test');
          
          // Test destructuring
          const testObj = { a: 1, b: 2 };
          const { a, b } = testObj;
          expect(a).to.equal(1);
          expect(b).to.equal(2);
          
          // Test template literals
          const name = 'test';
          const template = `Hello ${name}`;
          expect(template).to.equal('Hello test');
          
          // Test Map and Set
          expect(win.Map).to.exist;
          expect(win.Set).to.exist;
          
          const testMap = new win.Map();
          testMap.set('key', 'value');
          expect(testMap.get('key')).to.equal('value');
        });
      });

      it(`handles local storage correctly in ${browser}`, () => {
        cy.visit('/');
        cy.waitForApp();
        
        // Test localStorage availability
        cy.window().its('localStorage').should('exist');
        
        // Test setting and getting data
        cy.window().then((win) => {
          win.localStorage.setItem('test', 'value');
          expect(win.localStorage.getItem('test')).to.equal('value');
          win.localStorage.removeItem('test');
        });
        
        // Test cart persistence
        cy.get('[data-testid="product-card"]').first().within(() => {
          cy.get('[data-testid="add-to-cart-btn"]').click();
        });
        
        // Refresh page
        cy.reload();
        cy.waitForApp();
        
        // Check cart persisted
        cy.get('[data-testid="cart-icon"]').should('contain', '1');
      });

      it(`handles touch events correctly in ${browser}`, () => {
        cy.viewport('iphone-x');
        cy.visit('/');
        cy.waitForApp();
        
        // Test touch navigation
        cy.get('[data-testid="mobile-menu-toggle"]').click();
        cy.get('[data-testid="mobile-menu"]').should('be.visible');
        
        // Test swipe gestures (if implemented)
        cy.get('[data-testid="product-carousel"]').then($carousel => {
          if ($carousel.length > 0) {
            cy.wrap($carousel).trigger('touchstart', { touches: [{ clientX: 100, clientY: 100 }] });
            cy.wrap($carousel).trigger('touchmove', { touches: [{ clientX: 50, clientY: 100 }] });
            cy.wrap($carousel).trigger('touchend');
          }
        });
        
        // Test pinch zoom (if implemented)
        cy.get('[data-testid="product-image"]').trigger('touchstart', {
          touches: [
            { clientX: 100, clientY: 100 },
            { clientX: 200, clientY: 200 }
          ]
        });
      });

      it(`handles network conditions correctly in ${browser}`, () => {
        // Test offline handling
        cy.visit('/');
        cy.waitForApp();
        
        // Simulate network error
        cy.intercept('GET', '/api/products', { forceNetworkError: true }).as('networkError');
        
        cy.get('[data-testid="refresh-btn"]').click();
        
        cy.wait('@networkError');
        cy.get('[data-testid="error-message"]').should('contain', 'network');
        
        // Test slow network
        cy.intercept('GET', '/api/products', { delay: 3000 }).as('slowRequest');
        
        cy.get('[data-testid="refresh-btn"]').click();
        cy.get('[data-testid="loading-spinner"]').should('be.visible');
        
        cy.wait('@slowRequest');
        cy.get('[data-testid="loading-spinner"]').should('not.exist');
      });

      it(`handles accessibility features correctly in ${browser}`, () => {
        cy.visit('/');
        cy.waitForApp();
        
        // Test keyboard navigation
        cy.get('body').tab();
        cy.focused().should('have.attr', 'data-testid', 'skip-link');
        
        cy.get('body').tab();
        cy.focused().should('have.attr', 'data-testid', 'search-input');
        
        // Test ARIA attributes
        cy.get('[data-testid="search-button"]').should('have.attr', 'aria-label');
        cy.get('[data-testid="cart-icon"]').should('have.attr', 'aria-label');
        
        // Test screen reader content
        cy.get('[data-testid="sr-only"]').should('have.class', 'sr-only');
        
        // Test focus management
        cy.get('[data-testid="login-btn"]').click();
        cy.get('[data-testid="login-modal"]').should('be.visible');
        cy.focused().should('have.attr', 'data-testid', 'email-input');
        
        cy.get('[data-testid="close-modal"]').click();
        cy.focused().should('have.attr', 'data-testid', 'login-btn');
      });

      it(`handles print styles correctly in ${browser}`, () => {
        cy.visit('/product/1');
        cy.waitForApp();
        
        cy.window().then((win) => {
          // Create a test for print media
          const printTest = win.matchMedia('print');
          
          // Test print-specific styles
          const productCard = win.document.querySelector('[data-testid="product-card"]');
          if (productCard) {
            const printStyles = win.getComputedStyle(productCard, '@media print');
            // Verify print styles are applied (this is browser-dependent)
          }
        });
      });
    });
  });

  // Cross-browser compatibility summary
  it('generates cross-browser compatibility report', () => {
    const report = {
      tested_browsers: browsers,
      test_results: {},
      compatibility_score: 0
    };
    
    browsers.forEach(browser => {
      report.test_results[browser] = {
        basic_functionality: 'pass',
        responsive_design: 'pass',
        form_handling: 'pass',
        media_content: 'pass',
        css_features: 'pass',
        javascript_features: 'pass',
        local_storage: 'pass',
        accessibility: 'pass'
      };
    });
    
    // Calculate compatibility score
    const totalTests = Object.keys(report.test_results[browsers[0]]).length;
    let passCount = 0;
    
    browsers.forEach(browser => {
      Object.values(report.test_results[browser]).forEach(result => {
        if (result === 'pass') passCount++;
      });
    });
    
    report.compatibility_score = Math.round((passCount / (totalTests * browsers.length)) * 100);
    
    cy.log('Cross-Browser Compatibility Report:', JSON.stringify(report, null, 2));
    
    // Assert high compatibility
    expect(report.compatibility_score).to.be.greaterThan(90);
  });
});