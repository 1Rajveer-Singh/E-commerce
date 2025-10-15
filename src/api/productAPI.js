import api, { API_ENDPOINTS, buildQueryString } from './index';

export const productAPI = {
  // Get products with filters and pagination
  getProducts: (params = {}) => {
    const queryString = buildQueryString(params);
    const url = queryString ? `${API_ENDPOINTS.PRODUCTS.LIST}?${queryString}` : API_ENDPOINTS.PRODUCTS.LIST;
    return api.get(url);
  },

  // Get featured products
  getFeaturedProducts: (limit = 10) => {
    return api.get(`${API_ENDPOINTS.PRODUCTS.FEATURED}?limit=${limit}`);
  },

  // Get product by ID
  getProductById: (productId) => {
    return api.get(`${API_ENDPOINTS.PRODUCTS.DETAIL}/${productId}`);
  },

  // Get product by slug
  getProductBySlug: (slug) => {
    return api.get(`${API_ENDPOINTS.PRODUCTS.DETAIL}/slug/${slug}`);
  },

  // Search products
  searchProducts: (searchParams) => {
    const queryString = buildQueryString(searchParams);
    return api.get(`${API_ENDPOINTS.PRODUCTS.SEARCH}?${queryString}`);
  },

  // Get product categories
  getCategories: () => {
    return api.get(API_ENDPOINTS.PRODUCTS.CATEGORIES);
  },

  // Get product brands
  getBrands: () => {
    return api.get(API_ENDPOINTS.PRODUCTS.BRANDS);
  },

  // Get product reviews
  getProductReviews: (productId, params = {}) => {
    const queryString = buildQueryString(params);
    const url = API_ENDPOINTS.PRODUCTS.REVIEWS.replace(':id', productId);
    return api.get(queryString ? `${url}?${queryString}` : url);
  },

  // Add product review
  addProductReview: (productId, reviewData) => {
    const url = API_ENDPOINTS.PRODUCTS.REVIEWS.replace(':id', productId);
    return api.post(url, reviewData);
  },

  // Update product review
  updateProductReview: (productId, reviewId, reviewData) => {
    const url = `${API_ENDPOINTS.PRODUCTS.REVIEWS.replace(':id', productId)}/${reviewId}`;
    return api.put(url, reviewData);
  },

  // Delete product review
  deleteProductReview: (productId, reviewId) => {
    const url = `${API_ENDPOINTS.PRODUCTS.REVIEWS.replace(':id', productId)}/${reviewId}`;
    return api.delete(url);
  },

  // Get related products
  getRelatedProducts: (productId, limit = 6) => {
    return api.get(`${API_ENDPOINTS.PRODUCTS.DETAIL}/${productId}/related?limit=${limit}`);
  },

  // Get recommended products for user
  getRecommendedProducts: (userId, limit = 10) => {
    return api.get(`/ml/recommendations/user/${userId}?limit=${limit}`);
  },

  // Track product view
  trackProductView: (productId) => {
    return api.post(`${API_ENDPOINTS.PRODUCTS.DETAIL}/${productId}/view`);
  },

  // Get product analytics
  getProductAnalytics: (productId) => {
    return api.get(`${API_ENDPOINTS.PRODUCTS.DETAIL}/${productId}/analytics`);
  },

  // Check product availability
  checkAvailability: (productId, variantId = null) => {
    const params = variantId ? { variantId } : {};
    const queryString = buildQueryString(params);
    const url = `${API_ENDPOINTS.PRODUCTS.DETAIL}/${productId}/availability`;
    return api.get(queryString ? `${url}?${queryString}` : url);
  },

  // Get price history
  getPriceHistory: (productId) => {
    return api.get(`${API_ENDPOINTS.PRODUCTS.DETAIL}/${productId}/price-history`);
  },

  // Report product
  reportProduct: (productId, reason) => {
    return api.post(`${API_ENDPOINTS.PRODUCTS.DETAIL}/${productId}/report`, { reason });
  },
};