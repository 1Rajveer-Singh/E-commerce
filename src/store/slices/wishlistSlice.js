import { createSlice } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';

// Load wishlist from localStorage on initialization
const loadWishlistFromStorage = () => {
  try {
    const savedWishlist = localStorage.getItem('wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  } catch (error) {
    console.error('Failed to load wishlist from localStorage:', error);
    return [];
  }
};

// Save wishlist to localStorage
const saveWishlistToStorage = (items) => {
  try {
    localStorage.setItem('wishlist', JSON.stringify(items));
  } catch (error) {
    console.error('Failed to save wishlist to localStorage:', error);
  }
};

const initialState = {
  items: loadWishlistFromStorage(),
  isLoading: false,
  error: null,
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    addToWishlist: (state, action) => {
      const product = action.payload;
      const exists = state.items.find(item => item._id === product._id);
      if (!exists) {
        state.items.push({
          ...product,
          addedAt: new Date().toISOString()
        });
        saveWishlistToStorage(state.items);
        toast.success(`${product.name} added to wishlist!`);
      } else {
        toast.info(`${product.name} is already in your wishlist`);
      }
    },
    removeFromWishlist: (state, action) => {
      const productId = action.payload;
      const product = state.items.find(item => item._id === productId);
      state.items = state.items.filter(item => item._id !== productId);
      saveWishlistToStorage(state.items);
      if (product) {
        toast.success(`${product.name} removed from wishlist`);
      }
    },
    toggleWishlist: (state, action) => {
      const product = action.payload;
      const existingIndex = state.items.findIndex(item => item._id === product._id);
      
      if (existingIndex !== -1) {
        // Remove from wishlist
        state.items.splice(existingIndex, 1);
        saveWishlistToStorage(state.items);
        toast.success(`${product.name} removed from wishlist`);
      } else {
        // Add to wishlist
        state.items.push({
          ...product,
          addedAt: new Date().toISOString()
        });
        saveWishlistToStorage(state.items);
        toast.success(`${product.name} added to wishlist!`);
      }
    },
    clearWishlist: (state) => {
      state.items = [];
      saveWishlistToStorage([]);
      toast.success('Wishlist cleared');
    },
    setWishlist: (state, action) => {
      state.items = action.payload;
      saveWishlistToStorage(action.payload);
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  toggleWishlist,
  clearWishlist,
  setWishlist,
  setLoading,
  setError,
} = wishlistSlice.actions;

// Selectors
export const selectWishlistItems = (state) => state.wishlist.items;
export const selectWishlistCount = (state) => state.wishlist.items.length;
export const selectIsInWishlist = (productId) => (state) => 
  state.wishlist.items.some(item => item._id === productId);

export default wishlistSlice.reducer;