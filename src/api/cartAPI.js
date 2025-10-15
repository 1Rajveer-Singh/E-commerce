import api, { API_ENDPOINTS } from './index';

export const cartAPI = {
  // Get current cart
  getCart: () => {
    return api.get(API_ENDPOINTS.CART.GET);
  },

  // Add item to cart
  addToCart: (itemData) => {
    return api.post(API_ENDPOINTS.CART.ADD, itemData);
  },

  // Update cart item quantity
  updateCartItem: (itemId, updateData) => {
    const url = API_ENDPOINTS.CART.UPDATE.replace(':id', itemId);
    return api.put(url, updateData);
  },

  // Remove item from cart
  removeFromCart: (itemId) => {
    const url = API_ENDPOINTS.CART.REMOVE.replace(':id', itemId);
    return api.delete(url);
  },

  // Clear entire cart
  clearCart: () => {
    return api.delete(API_ENDPOINTS.CART.CLEAR);
  },

  // Apply coupon code
  applyCoupon: (couponCode) => {
    return api.post(API_ENDPOINTS.CART.APPLY_COUPON, { code: couponCode });
  },

  // Remove applied coupon
  removeCoupon: () => {
    return api.delete(API_ENDPOINTS.CART.REMOVE_COUPON);
  },

  // Validate coupon
  validateCoupon: (couponCode) => {
    return api.post('/cart/coupon/validate', { code: couponCode });
  },

  // Get available shipping methods
  getShippingMethods: (address) => {
    return api.post('/cart/shipping-methods', { address });
  },

  // Calculate shipping cost
  calculateShipping: (shippingMethod, address) => {
    return api.post('/cart/calculate-shipping', {
      shippingMethod,
      address,
    });
  },

  // Get cart totals
  getCartTotals: () => {
    return api.get('/cart/totals');
  },

  // Save cart for later (for guest users)
  saveGuestCart: (cartData) => {
    return api.post('/cart/guest/save', cartData);
  },

  // Retrieve saved guest cart
  getGuestCart: (cartId) => {
    return api.get(`/cart/guest/${cartId}`);
  },

  // Merge guest cart with user cart
  mergeGuestCart: (guestCartData) => {
    return api.post('/cart/merge-guest', guestCartData);
  },
};