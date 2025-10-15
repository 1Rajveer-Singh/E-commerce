import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { cartAPI } from '../../api/cartAPI';

// Async thunks for cart operations
export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (_, { rejectWithValue }) => {
    try {
      const response = await cartAPI.getCart();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch cart');
    }
  }
);

export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async ({ productId, quantity = 1, variantId }, { rejectWithValue }) => {
    try {
      const response = await cartAPI.addToCart({ productId, quantity, variantId });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add to cart');
    }
  }
);

export const updateCartItem = createAsyncThunk(
  'cart/updateCartItem',
  async ({ itemId, quantity }, { rejectWithValue }) => {
    try {
      const response = await cartAPI.updateCartItem(itemId, { quantity });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update cart');
    }
  }
);

export const removeFromCart = createAsyncThunk(
  'cart/removeFromCart',
  async (itemId, { rejectWithValue }) => {
    try {
      const response = await cartAPI.removeFromCart(itemId);
      return { itemId, ...response.data };
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to remove from cart');
    }
  }
);

export const clearCart = createAsyncThunk(
  'cart/clearCart',
  async (_, { rejectWithValue }) => {
    try {
      const response = await cartAPI.clearCart();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to clear cart');
    }
  }
);

export const applyCoupon = createAsyncThunk(
  'cart/applyCoupon',
  async (couponCode, { rejectWithValue }) => {
    try {
      const response = await cartAPI.applyCoupon(couponCode);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Invalid coupon code');
    }
  }
);

export const removeCoupon = createAsyncThunk(
  'cart/removeCoupon',
  async (_, { rejectWithValue }) => {
    try {
      const response = await cartAPI.removeCoupon();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to remove coupon');
    }
  }
);

// Helper function to calculate cart totals
const calculateTotals = (items, coupon = null, shippingCost = 0, taxRate = 0.1) => {
  const subtotal = items.reduce((total, item) => {
    const price = item.product?.salePrice || item.product?.basePrice || 0;
    return total + (price * item.quantity);
  }, 0);

  let discount = 0;
  if (coupon) {
    if (coupon.type === 'percentage') {
      discount = (subtotal * coupon.value) / 100;
    } else if (coupon.type === 'fixed') {
      discount = Math.min(coupon.value, subtotal);
    }
  }

  const discountedSubtotal = subtotal - discount;
  const tax = discountedSubtotal * taxRate;
  const total = discountedSubtotal + tax + shippingCost;

  return {
    subtotal: parseFloat(subtotal.toFixed(2)),
    discount: parseFloat(discount.toFixed(2)),
    discountedSubtotal: parseFloat(discountedSubtotal.toFixed(2)),
    tax: parseFloat(tax.toFixed(2)),
    shippingCost: parseFloat(shippingCost.toFixed(2)),
    total: parseFloat(total.toFixed(2)),
  };
};

const initialState = {
  items: [],
  itemCount: 0,
  totals: {
    subtotal: 0,
    discount: 0,
    discountedSubtotal: 0,
    tax: 0,
    shippingCost: 0,
    total: 0,
  },
  appliedCoupon: null,
  shippingAddress: null,
  isLoading: false,
  error: null,
  isDrawerOpen: false,
  lastAddedItem: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Local cart operations (for guest users)
    addToLocalCart: (state, action) => {
      const { product, quantity = 1, variantId } = action.payload;
      const existingItemIndex = state.items.findIndex(
        item => item.product._id === product._id && item.variantId === variantId
      );

      if (existingItemIndex !== -1) {
        state.items[existingItemIndex].quantity += quantity;
      } else {
        const newItem = {
          _id: Date.now().toString(), // Temporary ID for local cart
          product,
          quantity,
          variantId,
          addedAt: new Date().toISOString(),
        };
        state.items.push(newItem);
        state.lastAddedItem = newItem;
      }

      state.itemCount = state.items.reduce((total, item) => total + item.quantity, 0);
      state.totals = calculateTotals(state.items, state.appliedCoupon);
      
      // Auto-open cart drawer when item is added
      state.isDrawerOpen = true;
    },

    updateLocalCartItem: (state, action) => {
      const { itemId, quantity } = action.payload;
      const itemIndex = state.items.findIndex(item => item._id === itemId);
      
      if (itemIndex !== -1) {
        if (quantity <= 0) {
          state.items.splice(itemIndex, 1);
        } else {
          state.items[itemIndex].quantity = quantity;
        }
        
        state.itemCount = state.items.reduce((total, item) => total + item.quantity, 0);
        state.totals = calculateTotals(state.items, state.appliedCoupon);
      }
    },

    removeFromLocalCart: (state, action) => {
      const itemId = action.payload;
      state.items = state.items.filter(item => item._id !== itemId);
      state.itemCount = state.items.reduce((total, item) => total + item.quantity, 0);
      state.totals = calculateTotals(state.items, state.appliedCoupon);
    },

    clearLocalCart: (state) => {
      state.items = [];
      state.itemCount = 0;
      state.totals = {
        subtotal: 0,
        discount: 0,
        discountedSubtotal: 0,
        tax: 0,
        shippingCost: 0,
        total: 0,
      };
      state.appliedCoupon = null;
    },

    toggleCartDrawer: (state) => {
      state.isDrawerOpen = !state.isDrawerOpen;
    },

    openCartDrawer: (state) => {
      state.isDrawerOpen = true;
    },

    closeCartDrawer: (state) => {
      state.isDrawerOpen = false;
    },

    setShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
    },

    clearError: (state) => {
      state.error = null;
    },

    clearLastAddedItem: (state) => {
      state.lastAddedItem = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Cart
      .addCase(fetchCart.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.isLoading = false;
        // Handle the response structure from backend
        const responseData = action.payload.data || action.payload;
        const items = responseData.cart || action.payload.items || [];
        
        state.items = items;
        state.itemCount = responseData.summary?.totalItems || items.reduce((total, item) => total + item.quantity, 0);
        state.totals = responseData.summary ? {
          subtotal: responseData.summary.subtotal,
          discount: 0,
          discountedSubtotal: responseData.summary.subtotal,
          tax: responseData.summary.tax,
          shippingCost: 0,
          total: responseData.summary.total
        } : calculateTotals(items, state.appliedCoupon);
        state.appliedCoupon = action.payload.appliedCoupon || null;
        state.error = null;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Add to Cart
      .addCase(addToCart.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.isLoading = false;
        // Handle the response structure from backend - data.cart contains the items
        const cartData = action.payload.data || action.payload;
        const items = cartData.cart || action.payload.items || [];
        
        state.items = items;
        state.itemCount = items.reduce((total, item) => total + item.quantity, 0);
        state.totals = action.payload.totals || calculateTotals(items, state.appliedCoupon);
        state.lastAddedItem = items[items.length - 1] || null;
        state.isDrawerOpen = true;
        state.error = null;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Update Cart Item
      .addCase(updateCartItem.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.isLoading = false;
        // Handle the response structure from backend
        const cartData = action.payload.data || action.payload;
        const items = cartData.cart || action.payload.items || [];
        
        state.items = items;
        state.itemCount = items.reduce((total, item) => total + item.quantity, 0);
        state.totals = action.payload.totals || calculateTotals(items, state.appliedCoupon);
        state.error = null;
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Remove from Cart
      .addCase(removeFromCart.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = state.items.filter(item => item._id !== action.payload.itemId);
        state.itemCount = state.items.reduce((total, item) => total + item.quantity, 0);
        state.totals = calculateTotals(state.items, state.appliedCoupon);
        state.error = null;
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Clear Cart
      .addCase(clearCart.fulfilled, (state) => {
        state.items = [];
        state.itemCount = 0;
        state.totals = initialState.totals;
        state.appliedCoupon = null;
      })

      // Apply Coupon
      .addCase(applyCoupon.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(applyCoupon.fulfilled, (state, action) => {
        state.isLoading = false;
        state.appliedCoupon = action.payload.coupon;
        state.totals = action.payload.totals;
        state.error = null;
      })
      .addCase(applyCoupon.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Remove Coupon
      .addCase(removeCoupon.fulfilled, (state, action) => {
        state.appliedCoupon = null;
        state.totals = action.payload.totals;
      });
  },
});

export const {
  addToLocalCart,
  updateLocalCartItem,
  removeFromLocalCart,
  clearLocalCart,
  toggleCartDrawer,
  openCartDrawer,
  closeCartDrawer,
  setShippingAddress,
  clearError,
  clearLastAddedItem,
} = cartSlice.actions;

// Export updateQuantity as an alias for updateCartItem
export const updateQuantity = updateCartItem;

export default cartSlice.reducer;