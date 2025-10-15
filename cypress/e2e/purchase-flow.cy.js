describe('E-commerce User Journey - Complete Purchase Flow', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.waitForApp();
  });

  it('completes full purchase journey from product discovery to order confirmation', () => {
    cy.measurePerformance('complete-purchase-flow');
    
    // Step 1: Browse and search for products
    cy.get('[data-testid="hero-section"]').should('be.visible');
    cy.searchProducts('smartphone');
    
    // Verify search results
    cy.get('[data-testid="product-grid"]').should('be.visible');
    cy.get('[data-testid="product-card"]').should('have.length.at.least', 1);
    
    // Step 2: Filter products
    cy.filterByCategory('electronics');
    cy.filterByPriceRange(100, 500);
    
    // Step 3: View product details
    cy.get('[data-testid="product-card"]').first().click();
    cy.get('[data-testid="product-title"]').should('be.visible');
    cy.get('[data-testid="product-price"]').should('be.visible');
    cy.get('[data-testid="product-description"]').should('be.visible');
    
    // Step 4: Add to cart with variants
    cy.get('[data-testid="color-variant-black"]').click();
    cy.get('[data-testid="quantity-select"]').select('2');
    cy.addProductToCart('1', 2);
    
    // Step 5: Continue shopping and add another item
    cy.get('[data-testid="continue-shopping-btn"]').click();
    cy.visit('/products');
    cy.get('[data-testid="product-card"]').eq(1).click();
    cy.addProductToCart('2', 1);
    
    // Step 6: View cart and verify items
    cy.navigateToCart();
    cy.get('[data-testid="cart-item"]').should('have.length', 2);
    cy.get('[data-testid="cart-total"]').should('contain', '$');
    
    // Step 7: Update cart quantities
    cy.get('[data-testid="quantity-input"]').first().clear().type('3');
    cy.get('[data-testid="update-cart-btn"]').click();
    cy.get('[data-testid="cart-total"]').should('be.visible');
    
    // Step 8: Apply discount code
    cy.get('[data-testid="discount-input"]').type('SAVE10');
    cy.get('[data-testid="apply-discount-btn"]').click();
    cy.get('[data-testid="discount-applied"]').should('contain', 'SAVE10');
    
    // Step 9: Proceed to checkout
    cy.get('[data-testid="checkout-btn"]').click();
    cy.url().should('include', '/checkout');
    
    // Step 10: Fill shipping information
    cy.fillCheckoutForm({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '1234567890',
      address: '123 Test Street',
      city: 'Test City',
      state: 'NY',
      zipCode: '12345'
    });
    
    // Step 11: Select shipping method
    cy.get('[data-testid="shipping-method-standard"]').click();
    cy.get('[data-testid="continue-to-payment-btn"]').click();
    
    // Step 12: Fill payment information
    cy.fillPaymentForm({
      cardNumber: '4111111111111111',
      expiryMonth: '12',
      expiryYear: '2025',
      cvv: '123',
      nameOnCard: 'John Doe'
    });
    
    // Step 13: Review order
    cy.get('[data-testid="review-order-btn"]').click();
    cy.get('[data-testid="order-summary"]').should('be.visible');
    cy.get('[data-testid="order-items"]').should('contain', '2 items');
    
    // Step 14: Place order
    cy.get('[data-testid="place-order-btn"]').click();
    
    // Step 15: Verify order confirmation
    cy.url().should('include', '/order-confirmation');
    cy.get('[data-testid="order-number"]').should('be.visible');
    cy.get('[data-testid="order-success-message"]').should('contain', 'Order placed successfully');
    
    // Step 16: Verify email confirmation (mock)
    cy.get('[data-testid="email-sent-notice"]').should('contain', 'confirmation email');
    
    cy.endPerformanceMeasure();
  });

  it('handles guest checkout flow', () => {
    // Add item to cart as guest
    cy.addProductToCart('1');
    cy.navigateToCart();
    
    // Proceed to checkout as guest
    cy.get('[data-testid="checkout-btn"]').click();
    cy.get('[data-testid="guest-checkout-option"]').click();
    
    // Fill guest information
    cy.fillCheckoutForm();
    cy.get('[data-testid="guest-email-input"]').type('guest@example.com');
    
    // Complete guest purchase
    cy.fillPaymentForm();
    cy.get('[data-testid="place-order-btn"]').click();
    
    // Verify guest order confirmation
    cy.get('[data-testid="order-confirmation"]').should('be.visible');
    cy.get('[data-testid="create-account-offer"]').should('be.visible');
  });

  it('handles cart abandonment recovery', () => {
    cy.addProductToCart('1');
    cy.navigateToCart();
    
    // Start checkout process
    cy.get('[data-testid="checkout-btn"]').click();
    cy.fillCheckoutForm();
    
    // Abandon cart (navigate away)
    cy.visit('/');
    
    // Check for cart recovery notification
    cy.get('[data-testid="cart-recovery-banner"]').should('be.visible');
    cy.get('[data-testid="return-to-cart-btn"]').click();
    
    // Verify cart state is preserved
    cy.url().should('include', '/cart');
    cy.get('[data-testid="cart-item"]').should('exist');
  });

  it('handles inventory checks during checkout', () => {
    cy.addProductToCart('1', 5);
    cy.navigateToCart();
    
    // Mock inventory shortage
    cy.intercept('POST', '/api/orders', {
      statusCode: 400,
      body: { 
        error: 'INSUFFICIENT_INVENTORY',
        message: 'Only 3 items available',
        availableQuantity: 3
      }
    }).as('inventoryError');
    
    cy.get('[data-testid="checkout-btn"]').click();
    cy.fillCheckoutForm();
    cy.fillPaymentForm();
    cy.get('[data-testid="place-order-btn"]').click();
    
    // Handle inventory error
    cy.wait('@inventoryError');
    cy.get('[data-testid="inventory-error"]').should('contain', 'Only 3 items available');
    cy.get('[data-testid="update-quantity-btn"]').click();
    
    // Verify quantity updated
    cy.get('[data-testid="quantity-input"]').should('have.value', '3');
  });

  it('handles payment failures gracefully', () => {
    cy.addProductToCart('1');
    cy.navigateToCart();
    cy.get('[data-testid="checkout-btn"]').click();
    
    cy.fillCheckoutForm();
    
    // Mock payment failure
    cy.intercept('POST', '/api/payment/process', {
      statusCode: 400,
      body: { 
        error: 'PAYMENT_DECLINED',
        message: 'Your card was declined'
      }
    }).as('paymentError');
    
    cy.fillPaymentForm({
      cardNumber: '4000000000000002' // Declined card
    });
    
    cy.get('[data-testid="place-order-btn"]').click();
    
    // Handle payment error
    cy.wait('@paymentError');
    cy.get('[data-testid="payment-error"]').should('contain', 'card was declined');
    cy.get('[data-testid="try-different-card-btn"]').should('be.visible');
    
    // Try with different card
    cy.get('[data-testid="try-different-card-btn"]').click();
    cy.fillPaymentForm(); // Use default valid card
    cy.get('[data-testid="place-order-btn"]').click();
    
    // Verify successful payment
    cy.url().should('include', '/order-confirmation');
  });

  it('supports mobile checkout experience', () => {
    cy.viewport('iphone-x');
    
    cy.addProductToCart('1');
    cy.get('[data-testid="mobile-cart-icon"]').click();
    
    // Mobile-specific cart interactions
    cy.get('[data-testid="mobile-cart-drawer"]').should('be.visible');
    cy.swipe('up', '[data-testid="mobile-cart-drawer"]');
    
    cy.get('[data-testid="mobile-checkout-btn"]').click();
    
    // Mobile checkout form
    cy.get('[data-testid="mobile-checkout-form"]').should('be.visible');
    cy.fillCheckoutForm();
    
    // Mobile payment
    cy.get('[data-testid="mobile-payment-section"]').should('be.visible');
    cy.fillPaymentForm();
    
    // Complete mobile order
    cy.get('[data-testid="mobile-place-order-btn"]').click();
    cy.get('[data-testid="mobile-order-success"]').should('be.visible');
  });

  it('tests express checkout options', () => {
    cy.addProductToCart('1');
    cy.navigateToCart();
    
    // Test Apple Pay button (mock)
    cy.get('[data-testid="apple-pay-btn"]').should('be.visible');
    cy.window().then((win) => {
      // Mock Apple Pay availability
      win.ApplePaySession = {
        canMakePayments: () => true,
        supportsVersion: () => true
      };
    });
    
    cy.get('[data-testid="apple-pay-btn"]').click();
    cy.get('[data-testid="apple-pay-sheet"]').should('be.visible');
    
    // Test Google Pay button (mock)
    cy.get('[data-testid="google-pay-btn"]').should('be.visible');
    
    // Test PayPal Express
    cy.get('[data-testid="paypal-express-btn"]').click();
    cy.origin('https://www.sandbox.paypal.com', () => {
      // Mock PayPal interaction
      cy.get('[data-testid="paypal-login"]').should('be.visible');
    });
  });

  afterEach(() => {
    // Clean up after each test
    cy.clearLocalStorage();
    cy.clearCookies();
  });
});