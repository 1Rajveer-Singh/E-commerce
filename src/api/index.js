import axios from 'axios';
import { store } from '../store/store';
import { resetAuthState } from '../store/slices/authSlice';
import toast from 'react-hot-toast';

// Create axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const { response } = error;
    
    if (response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      store.dispatch(resetAuthState());
      
      // Only show toast if not on login/register pages
      if (!window.location.pathname.includes('/login') && 
          !window.location.pathname.includes('/register')) {
        toast.error('Session expired. Please login again.');
        window.location.href = '/login';
      }
    } else if (response?.status === 403) {
      toast.error('Access forbidden. You do not have permission to perform this action.');
    } else if (response?.status === 404) {
      // Don't show toast for 404s as they might be expected
      console.warn('Resource not found:', error.config?.url);
    } else if (response?.status >= 500) {
      toast.error('Server error. Please try again later.');
    } else if (error.code === 'NETWORK_ERROR' || error.message === 'Network Error') {
      toast.error('Network error. Please check your connection.');
    }
    
    return Promise.reject(error);
  }
);

// Helper function to handle file uploads
export const createFormData = (data, fileField = 'file') => {
  const formData = new FormData();
  
  Object.keys(data).forEach((key) => {
    if (key === fileField && data[key]) {
      if (Array.isArray(data[key])) {
        data[key].forEach((file, index) => {
          formData.append(`${fileField}[${index}]`, file);
        });
      } else {
        formData.append(fileField, data[key]);
      }
    } else if (data[key] !== undefined && data[key] !== null) {
      if (typeof data[key] === 'object' && !(data[key] instanceof File)) {
        formData.append(key, JSON.stringify(data[key]));
      } else {
        formData.append(key, data[key]);
      }
    }
  });
  
  return formData;
};

// Helper function to build query string
export const buildQueryString = (params) => {
  const query = new URLSearchParams();
  
  Object.keys(params).forEach((key) => {
    const value = params[key];
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value)) {
        value.forEach((item) => query.append(key, item));
      } else {
        query.append(key, value.toString());
      }
    }
  });
  
  return query.toString();
};

// API endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email',
    RESEND_VERIFICATION: '/auth/resend-verification',
    GOOGLE: '/auth/google',
    FACEBOOK: '/auth/facebook',
  },
  
  // User endpoints
  USERS: {
    PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
    CHANGE_PASSWORD: '/users/change-password',
    ADDRESSES: '/users/addresses',
    PREFERENCES: '/users/preferences',
    DELETE_ACCOUNT: '/users/delete-account',
  },
  
  // Product endpoints
  PRODUCTS: {
    LIST: '/products',
    DETAIL: '/products',
    FEATURED: '/products/featured',
    SEARCH: '/products/search',
    CATEGORIES: '/categories',
    BRANDS: '/products/brands',
    REVIEWS: '/products/:id/reviews',
  },
  
  // Cart endpoints
  CART: {
    GET: '/cart',
    ADD: '/cart/add',
    UPDATE: '/cart/update/:id',
    REMOVE: '/cart/remove/:id',
    CLEAR: '/cart/clear',
    APPLY_COUPON: '/cart/coupon/apply',
    REMOVE_COUPON: '/cart/coupon/remove',
  },
  
  // Order endpoints
  ORDERS: {
    LIST: '/orders',
    CREATE: '/orders',
    DETAIL: '/orders/:id',
    CANCEL: '/orders/:id/cancel',
    TRACK: '/orders/:id/track',
  },
  
  // Payment endpoints
  PAYMENT: {
    METHODS: '/payment/methods',
    CREATE_INTENT: '/payment/create-intent',
    CONFIRM: '/payment/confirm',
    WEBHOOK: '/payment/webhook',
  },
  
  // Wishlist endpoints
  WISHLIST: {
    GET: '/wishlist',
    ADD: '/wishlist/add',
    REMOVE: '/wishlist/remove/:id',
    CLEAR: '/wishlist/clear',
  },
  
  // Admin endpoints
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    USERS: '/admin/users',
    PRODUCTS: '/admin/products',
    ORDERS: '/admin/orders',
    ANALYTICS: '/admin/analytics',
    SETTINGS: '/admin/settings',
  },
  
  // ML endpoints
  ML: {
    RECOMMENDATIONS: '/ml/recommendations',
    SEGMENTATION: '/ml/segmentation',
    ANALYTICS: '/ml/analytics',
  },
};

export default api;