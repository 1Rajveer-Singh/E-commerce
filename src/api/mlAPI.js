import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const ML_API_URL = `${API_BASE_URL}/api/ml`;

/**
 * Customer Segmentation API
 */
export const segmentationAPI = {
  // Analyze customers and perform segmentation
  analyzeCustomers: async (transactions) => {
    const response = await axios.post(`${ML_API_URL}/segmentation/analyze`, {
      transactions
    });
    return response.data;
  },

  // Predict segment for a single customer
  predictSegment: async (rfmData) => {
    const response = await axios.post(`${ML_API_URL}/segmentation/predict`, {
      rfm_data: rfmData
    });
    return response.data;
  },

  // Get all customer segments
  getAllSegments: async () => {
    const response = await axios.get(`${ML_API_URL}/segmentation/segments`);
    return response.data;
  },

  // Get specific segment details
  getSegmentDetails: async (segmentName) => {
    const response = await axios.get(`${ML_API_URL}/segmentation/segment/${segmentName}`);
    return response.data;
  },

  // Analyze customer journey
  analyzeCustomerJourney: async (customerId, transactions) => {
    const response = await axios.post(`${ML_API_URL}/segmentation/customer-journey`, {
      customer_id: customerId,
      transactions
    });
    return response.data;
  }
};

/**
 * Recommendation API
 */
export const recommendationAPI = {
  // Get collaborative filtering recommendations
  getCollaborativeRecommendations: async (userId, interactions, nRecommendations = 10) => {
    const response = await axios.post(`${ML_API_URL}/recommendations/collaborative`, {
      user_id: userId,
      interactions,
      n_recommendations: nRecommendations
    });
    return response.data;
  },

  // Get content-based recommendations
  getContentRecommendations: async (productId, products, nRecommendations = 10) => {
    const response = await axios.post(`${ML_API_URL}/recommendations/content-based`, {
      product_id: productId,
      products,
      n_recommendations: nRecommendations
    });
    return response.data;
  },

  // Get hybrid recommendations
  getHybridRecommendations: async (userId, interactions, products, nRecommendations = 10) => {
    const response = await axios.post(`${ML_API_URL}/recommendations/hybrid`, {
      user_id: userId,
      interactions,
      products,
      n_recommendations: nRecommendations
    });
    return response.data;
  },

  // Get trending products
  getTrendingProducts: async (interactions, nRecommendations = 10) => {
    const response = await axios.post(`${ML_API_URL}/recommendations/trending`, {
      interactions,
      n_recommendations: nRecommendations
    });
    return response.data;
  },

  // Get personalized recommendations for user
  getPersonalizedRecommendations: async (userId, nRecommendations = 10) => {
    const response = await axios.get(`${ML_API_URL}/recommendations/user/${userId}`, {
      params: { n_recommendations: nRecommendations }
    });
    return response.data;
  }
};

/**
 * Analytics API
 */
export const analyticsAPI = {
  // Get sales forecast
  getSalesForecast: async (historicalData, periods = 30) => {
    const response = await axios.post(`${ML_API_URL}/analytics/forecast`, {
      historical_data: historicalData,
      periods
    });
    return response.data;
  },

  // Perform cohort analysis
  getCohortAnalysis: async (transactions, cohortPeriod = 'monthly') => {
    const response = await axios.post(`${ML_API_URL}/analytics/cohort`, {
      transactions,
      cohort_period: cohortPeriod
    });
    return response.data;
  },

  // Get churn prediction
  getChurnPrediction: async (customerData) => {
    const response = await axios.post(`${ML_API_URL}/analytics/churn`, {
      customer_data: customerData
    });
    return response.data;
  },

  // Calculate customer lifetime value
  getCustomerLTV: async (customerData) => {
    const response = await axios.post(`${ML_API_URL}/analytics/ltv`, {
      customer_data: customerData
    });
    return response.data;
  },

  // Get business insights
  getBusinessInsights: async (transactions, products) => {
    const response = await axios.post(`${ML_API_URL}/analytics/insights`, {
      transactions,
      products
    });
    return response.data;
  }
};

/**
 * Sentiment Analysis API
 */
export const sentimentAPI = {
  // Analyze reviews sentiment
  analyzeReviews: async (reviews, productId = null) => {
    const response = await axios.post(`${ML_API_URL}/sentiment/analyze`, {
      reviews,
      product_id: productId
    });
    return response.data;
  },

  // Batch analyze multiple reviews
  batchAnalyze: async (reviewsData) => {
    const response = await axios.post(`${ML_API_URL}/sentiment/batch`, {
      reviews_data: reviewsData
    });
    return response.data;
  },

  // Get sentiment trends
  getSentimentTrends: async (reviews, timeframe = 'monthly') => {
    const response = await axios.post(`${ML_API_URL}/sentiment/trends`, {
      reviews,
      timeframe
    });
    return response.data;
  },

  // Get product sentiment summary
  getProductSentiment: async (productId, reviews) => {
    const response = await axios.post(`${ML_API_URL}/sentiment/product/${productId}`, {
      reviews
    });
    return response.data;
  }
};

/**
 * ML Service Health Check
 */
export const mlHealthCheck = async () => {
  try {
    const response = await axios.get(`${ML_API_URL}/health`);
    return response.data;
  } catch (error) {
    console.error('ML Service health check failed:', error);
    return { status: 'unavailable', error: error.message };
  }
};

export default {
  segmentation: segmentationAPI,
  recommendations: recommendationAPI,
  analytics: analyticsAPI,
  sentiment: sentimentAPI,
  healthCheck: mlHealthCheck
};