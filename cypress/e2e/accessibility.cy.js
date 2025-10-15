describe('Accessibility Testing', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.waitForApp();
    cy.injectAxe();
  });

  it('passes accessibility audit on homepage', () => {
    cy.checkA11y(null, {
      rules: {
        'color-contrast': { enabled: true },
        'keyboard-navigation': { enabled: true },
        'aria-labels': { enabled: true },
        'heading-order': { enabled: true }
      }
    });
  });

  it('ensures keyboard navigation works throughout the site', () => {
    // Test main navigation
    cy.get('body').tab();
    cy.focused().should('have.attr', 'role', 'button').or('be', 'a');
    
    // Navigate through main menu
    cy.get('[data-testid="main-menu"]').within(() => {
      cy.get('a').first().focus();
      
      // Test arrow key navigation
      cy.focused().trigger('keydown', { key: 'ArrowRight' });
      cy.focused().should('not.equal', cy.get('a').first());
      
      // Test Enter key activation
      cy.focused().trigger('keydown', { key: 'Enter' });
    });
    
    // Test search functionality with keyboard
    cy.get('[data-testid="search-input"]').focus().type('test product{enter}');
    cy.url().should('include', 'search=test%20product');
    
    // Test product grid keyboard navigation
    cy.get('[data-testid="product-card"]').first().focus();
    cy.focused().trigger('keydown', { key: 'Enter' });
    cy.url().should('include', '/product/');
  });

  it('provides proper ARIA labels and roles', () => {
    // Check main navigation
    cy.get('[data-testid="main-nav"]').should('have.attr', 'role', 'navigation');
    cy.get('[data-testid="main-nav"]').should('have.attr', 'aria-label');
    
    // Check search functionality
    cy.get('[data-testid="search-input"]').should('have.attr', 'aria-label');
    cy.get('[data-testid="search-button"]').should('have.attr', 'aria-label');
    
    // Check cart icon
    cy.get('[data-testid="cart-icon"]').should('have.attr', 'aria-label');
    cy.get('[data-testid="cart-count"]').should('have.attr', 'aria-live', 'polite');
  });

  it('supports screen reader navigation on product pages', () => {
    cy.visit('/product/1');
    cy.waitForApp();
    
    // Check product page structure
    cy.get('h1').should('exist').and('be.visible');
    cy.get('[data-testid="product-price"]').should('have.attr', 'aria-label');
    cy.get('[data-testid="product-rating"]').should('have.attr', 'aria-label');
    
    // Check product images
    cy.get('[data-testid="product-image"]').each(($img) => {
      cy.wrap($img).should('have.attr', 'alt').and('not.be.empty');
    });
    
    // Check form controls
    cy.get('[data-testid="quantity-select"]').should('have.attr', 'aria-label');
    cy.get('[data-testid="add-to-cart-btn"]').should('not.have.attr', 'disabled');
    
    cy.checkA11y('[data-testid="product-details"]');
  });

  it('ensures cart accessibility', () => {
    // Add item to cart first
    cy.addProductToCart('1');
    cy.navigateToCart();
    
    // Check cart page structure
    cy.get('h1').should('contain', 'Shopping Cart');
    cy.get('[data-testid="cart-items"]').should('have.attr', 'role', 'list');
    
    // Check cart item accessibility
    cy.get('[data-testid="cart-item"]').each(($item) => {
      cy.wrap($item).within(() => {
        cy.get('[data-testid="quantity-input"]').should('have.attr', 'aria-label');
        cy.get('[data-testid="remove-item-btn"]').should('have.attr', 'aria-label');
        cy.get('img').should('have.attr', 'alt').and('not.be.empty');
      });
    });
    
    // Check cart summary
    cy.get('[data-testid="cart-summary"]').within(() => {
      cy.get('[data-testid="subtotal"]').should('have.attr', 'aria-label');
      cy.get('[data-testid="total"]').should('have.attr', 'aria-label');
    });
    
    cy.checkA11y('[data-testid="cart-page"]');
  });

  it('ensures checkout form accessibility', () => {
    cy.addProductToCart('1');
    cy.navigateToCart();
    cy.get('[data-testid="checkout-btn"]').click();
    
    // Check form structure
    cy.get('form').should('have.attr', 'role', 'form');
    cy.get('fieldset').should('exist');
    
    // Check form field accessibility
    cy.get('input[type="text"], input[type="email"], input[type="tel"]').each(($input) => {
      cy.wrap($input).should('have.attr', 'id');
      cy.wrap($input).then(($el) => {
        const id = $el.attr('id');
        cy.get(`label[for="${id}"]`).should('exist');
      });
    });
    
    // Check required field indicators
    cy.get('input[required]').each(($input) => {
      cy.wrap($input).should('have.attr', 'aria-required', 'true');
    });
    
    // Check error messages
    cy.get('[data-testid="checkout-submit"]').click();
    cy.get('[role="alert"]').should('exist');
    cy.get('input:invalid').each(($input) => {
      cy.wrap($input).should('have.attr', 'aria-describedby');
    });
    
    cy.checkA11y('form');
  });

  it('ensures modal and dialog accessibility', () => {
    // Test product quick view modal
    cy.get('[data-testid="product-card"]').first().within(() => {
      cy.get('[data-testid="quick-view-btn"]').click();
    });
    
    cy.get('[data-testid="product-modal"]').within(() => {
      // Check modal structure
      cy.root().should('have.attr', 'role', 'dialog');
      cy.root().should('have.attr', 'aria-modal', 'true');
      cy.root().should('have.attr', 'aria-labelledby');
      
      // Check focus management
      cy.focused().should('exist');
      
      // Check close button
      cy.get('[data-testid="modal-close"]').should('have.attr', 'aria-label');
      
      // Test escape key
      cy.get('body').type('{esc}');
    });
    
    // Modal should be closed
    cy.get('[data-testid="product-modal"]').should('not.exist');
  });

  it('provides proper color contrast', () => {
    cy.checkA11y(null, {
      rules: {
        'color-contrast': { enabled: true }
      }
    });
    
    // Check specific elements with custom colors
    cy.get('[data-testid="primary-button"]').should('be.visible');
    cy.get('[data-testid="secondary-button"]').should('be.visible');
    cy.get('[data-testid="success-message"]').should('be.visible');
    cy.get('[data-testid="error-message"]').should('be.visible');
  });

  it('ensures proper heading hierarchy', () => {
    // Check homepage heading structure
    cy.get('h1').should('have.length', 1);
    
    cy.get('h1, h2, h3, h4, h5, h6').then(($headings) => {
      const headingLevels = [];
      $headings.each((index, heading) => {
        headingLevels.push(parseInt(heading.tagName.charAt(1)));
      });
      
      // Verify heading hierarchy doesn't skip levels
      for (let i = 1; i < headingLevels.length; i++) {
        const current = headingLevels[i];
        const previous = headingLevels[i - 1];
        expect(current).to.be.at.most(previous + 1);
      }
    });
  });

  it('supports high contrast mode', () => {
    // Simulate high contrast mode
    cy.window().then((win) => {
      win.matchMedia = cy.stub().returns({
        matches: true,
        media: '(prefers-contrast: high)',
        addEventListener: cy.stub(),
        removeEventListener: cy.stub()
      });
    });
    
    cy.reload();
    cy.waitForApp();
    
    // Check that high contrast styles are applied
    cy.get('body').should('have.class', 'high-contrast');
    
    // Verify critical elements are still visible
    cy.get('[data-testid="main-nav"]').should('be.visible');
    cy.get('[data-testid="product-card"]').should('be.visible');
    cy.get('[data-testid="cart-icon"]').should('be.visible');
  });

  it('supports reduced motion preferences', () => {
    // Simulate reduced motion preference
    cy.window().then((win) => {
      win.matchMedia = cy.stub().returns({
        matches: true,
        media: '(prefers-reduced-motion: reduce)',
        addEventListener: cy.stub(),
        removeEventListener: cy.stub()
      });
    });
    
    cy.reload();
    cy.waitForApp();
    
    // Check that animations are disabled
    cy.get('body').should('have.class', 'reduced-motion');
    
    // Verify functionality still works without animations
    cy.get('[data-testid="mobile-menu-toggle"]').click();
    cy.get('[data-testid="mobile-menu"]').should('be.visible');
  });

  it('provides proper focus indicators', () => {
    // Test focus visibility on interactive elements
    const interactiveElements = [
      '[data-testid="search-input"]',
      '[data-testid="cart-icon"]',
      '[data-testid="product-card"] a',
      'button',
      'a[href]'
    ];
    
    interactiveElements.forEach(selector => {
      cy.get(selector).first().focus().should('have.focus');
      
      // Check that focus is visible (not outline: none)
      cy.focused().should(($el) => {
        const outline = $el.css('outline');
        const outlineWidth = $el.css('outline-width');
        const boxShadow = $el.css('box-shadow');
        
        // Should have some form of focus indicator
        expect(
          outline !== 'none' || 
          outlineWidth !== '0px' || 
          boxShadow !== 'none'
        ).to.be.true;
      });
    });
  });

  it('ensures form validation is accessible', () => {
    cy.visit('/login');
    
    // Submit empty form to trigger validation
    cy.get('[data-testid="login-submit"]').click();
    
    // Check that error messages are properly associated
    cy.get('input:invalid').each(($input) => {
      cy.wrap($input).should('have.attr', 'aria-describedby');
      
      const errorId = $input.attr('aria-describedby');
      cy.get(`#${errorId}`).should('exist').and('have.attr', 'role', 'alert');
    });
    
    // Check that errors are announced to screen readers
    cy.get('[role="alert"]').should('be.visible');
  });
});