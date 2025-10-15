import express from 'express';
import axios from 'axios';

const router = express.Router();

// ML Service base URL
const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

/**
 * Helper function to make requests to ML service
 */
const callMLService = async (endpoint, method = 'GET', data = null) => {
  try {
    const config = {
      method,
      url: `${ML_SERVICE_URL}${endpoint}`,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (data) {
      config.data = data;
    }

    const response = await axios(config);
    return response.data;
  } catch (error) {
    console.error(`ML Service Error: ${error.message}`);
    throw new Error(
      error.response?.data?.detail || 'ML service unavailable'
    );
  }
};

// ============================================================================
// CUSTOMER SEGMENTATION ROUTES
// ============================================================================

/**
 * POST /api/ml/segmentation/analyze
 * Perform RFM analysis and customer segmentation
 */
router.post('/segmentation/analyze', async (req, res, next) => {
  try {
    const { transactions } = req.body;

    if (!transactions || !Array.isArray(transactions)) {
      return res.status(400).json({
        success: false,
        error: 'Transactions array is required',
      });
    }

    const result = await callMLService(
      '/api/ml/segmentation/analyze',
      'POST',
      { transactions }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/ml/segmentation/predict
 * Predict segment for a single customer
 */
router.post('/segmentation/predict', async (req, res, next) => {
  try {
    const { rfm_data } = req.body;

    if (!rfm_data) {
      return res.status(400).json({
        success: false,
        error: 'RFM data is required',
      });
    }

    const result = await callMLService(
      '/api/ml/segmentation/predict',
      'POST',
      { rfm_data }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/ml/segmentation/segments
 * Get all customer segments
 */
router.get('/segmentation/segments', async (req, res, next) => {
  try {
    const result = await callMLService('/api/ml/segmentation/segments');
    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/ml/segmentation/segment/:segmentName
 * Get details for a specific segment
 */
router.get('/segmentation/segment/:segmentName', async (req, res, next) => {
  try {
    const { segmentName } = req.params;
    const result = await callMLService(
      `/api/ml/segmentation/segment/${segmentName}`
    );
    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/ml/segmentation/customer-journey
 * Analyze customer journey
 */
router.post('/segmentation/customer-journey', async (req, res, next) => {
  try {
    const { customer_id, transactions } = req.body;

    if (!customer_id || !transactions) {
      return res.status(400).json({
        success: false,
        error: 'Customer ID and transactions are required',
      });
    }

    const result = await callMLService(
      '/api/ml/segmentation/customer-journey',
      'POST',
      { customer_id, transactions }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// RECOMMENDATION ROUTES
// ============================================================================

/**
 * POST /api/ml/recommendations/collaborative
 * Get collaborative filtering recommendations
 */
router.post('/recommendations/collaborative', async (req, res, next) => {
  try {
    const { user_id, interactions, n_recommendations = 10 } = req.body;

    if (!user_id || !interactions) {
      return res.status(400).json({
        success: false,
        error: 'User ID and interactions are required',
      });
    }

    const result = await callMLService(
      '/api/ml/recommendations/collaborative',
      'POST',
      { user_id, interactions, n_recommendations }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/ml/recommendations/content-based
 * Get content-based recommendations
 */
router.post('/recommendations/content-based', async (req, res, next) => {
  try {
    const { product_id, products, n_recommendations = 10 } = req.body;

    if (!product_id || !products) {
      return res.status(400).json({
        success: false,
        error: 'Product ID and products list are required',
      });
    }

    const result = await callMLService(
      '/api/ml/recommendations/content-based',
      'POST',
      { product_id, products, n_recommendations }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/ml/recommendations/hybrid
 * Get hybrid recommendations
 */
router.post('/recommendations/hybrid', async (req, res, next) => {
  try {
    const { user_id, interactions, products, n_recommendations = 10 } = req.body;

    if (!user_id || !interactions || !products) {
      return res.status(400).json({
        success: false,
        error: 'User ID, interactions, and products are required',
      });
    }

    const result = await callMLService(
      '/api/ml/recommendations/hybrid',
      'POST',
      { user_id, interactions, products, n_recommendations }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/ml/recommendations/trending
 * Get trending products
 */
router.post('/recommendations/trending', async (req, res, next) => {
  try {
    const { interactions, time_window_days = 30, n_recommendations = 10 } = req.body;

    if (!interactions) {
      return res.status(400).json({
        success: false,
        error: 'Interactions are required',
      });
    }

    const result = await callMLService(
      '/api/ml/recommendations/trending',
      'POST',
      { interactions, time_window_days, n_recommendations }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/ml/recommendations/personalized
 * Get personalized recommendations based on segment
 */
router.post('/recommendations/personalized', async (req, res, next) => {
  try {
    const { user_id, user_segment, interactions, products, n_recommendations = 10 } = req.body;

    if (!user_id || !user_segment || !interactions || !products) {
      return res.status(400).json({
        success: false,
        error: 'User ID, segment, interactions, and products are required',
      });
    }

    const result = await callMLService(
      '/api/ml/recommendations/personalized',
      'POST',
      { user_id, user_segment, interactions, products, n_recommendations }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// ANALYTICS ROUTES
// ============================================================================

/**
 * POST /api/ml/analytics/clv
 * Calculate Customer Lifetime Value
 */
router.post('/analytics/clv', async (req, res, next) => {
  try {
    const { customer_id, transactions, prediction_months = 12 } = req.body;

    if (!customer_id || !transactions) {
      return res.status(400).json({
        success: false,
        error: 'Customer ID and transactions are required',
      });
    }

    const result = await callMLService(
      '/api/ml/analytics/clv',
      'POST',
      { customer_id, transactions, prediction_months }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/ml/analytics/churn
 * Predict customer churn
 */
router.post('/analytics/churn', async (req, res, next) => {
  try {
    const { customer_id, transactions, threshold_days = 90 } = req.body;

    if (!customer_id || !transactions) {
      return res.status(400).json({
        success: false,
        error: 'Customer ID and transactions are required',
      });
    }

    const result = await callMLService(
      '/api/ml/analytics/churn',
      'POST',
      { customer_id, transactions, threshold_days }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/ml/analytics/forecast
 * Forecast sales
 */
router.post('/analytics/forecast', async (req, res, next) => {
  try {
    const { transactions, forecast_days = 30 } = req.body;

    if (!transactions) {
      return res.status(400).json({
        success: false,
        error: 'Transactions are required',
      });
    }

    const result = await callMLService(
      '/api/ml/analytics/forecast',
      'POST',
      { transactions, forecast_days }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/ml/analytics/cohort
 * Perform cohort analysis
 */
router.post('/analytics/cohort', async (req, res, next) => {
  try {
    const { transactions } = req.body;

    if (!transactions) {
      return res.status(400).json({
        success: false,
        error: 'Transactions are required',
      });
    }

    const result = await callMLService(
      '/api/ml/analytics/cohort',
      'POST',
      { transactions }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/ml/analytics/product-performance
 * Analyze product performance
 */
router.post('/analytics/product-performance', async (req, res, next) => {
  try {
    const { transactions, top_n = 20 } = req.body;

    if (!transactions) {
      return res.status(400).json({
        success: false,
        error: 'Transactions are required',
      });
    }

    const result = await callMLService(
      '/api/ml/analytics/product-performance',
      'POST',
      { transactions, top_n }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/ml/analytics/business-metrics
 * Get business metrics summary
 */
router.post('/analytics/business-metrics', async (req, res, next) => {
  try {
    const { transactions, period_days = 30 } = req.body;

    if (!transactions) {
      return res.status(400).json({
        success: false,
        error: 'Transactions are required',
      });
    }

    const result = await callMLService(
      '/api/ml/analytics/business-metrics',
      'POST',
      { transactions, period_days }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// SENTIMENT ANALYSIS ROUTES
// ============================================================================

/**
 * POST /api/ml/sentiment/analyze
 * Analyze sentiment of a single text
 */
router.post('/sentiment/analyze', async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        error: 'Text is required',
      });
    }

    const result = await callMLService(
      '/api/ml/sentiment/analyze',
      'POST',
      { text }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/ml/sentiment/reviews
 * Analyze sentiment of multiple reviews
 */
router.post('/sentiment/reviews', async (req, res, next) => {
  try {
    const { reviews, product_id } = req.body;

    if (!reviews) {
      return res.status(400).json({
        success: false,
        error: 'Reviews are required',
      });
    }

    const result = await callMLService(
      '/api/ml/sentiment/reviews',
      'POST',
      { reviews, product_id }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/ml/sentiment/product/:productId
 * Get sentiment summary for a product
 */
router.post('/sentiment/product/:productId', async (req, res, next) => {
  try {
    const { productId } = req.params;
    const { reviews } = req.body;

    if (!reviews) {
      return res.status(400).json({
        success: false,
        error: 'Reviews are required',
      });
    }

    const result = await callMLService(
      `/api/ml/sentiment/product/${productId}`,
      'POST',
      { reviews }
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
});

// Health check
router.get('/health', async (req, res, next) => {
  try {
    const result = await callMLService('/health');
    res.json(result);
  } catch (error) {
    next(error);
  }
});

export default router;
