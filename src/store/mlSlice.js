import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import mlAPI from '../api/mlAPI';

// Async Thunks for Customer Segmentation
export const analyzeCustomers = createAsyncThunk(
  'ml/analyzeCustomers',
  async (transactions, { rejectWithValue }) => {
    try {
      const response = await mlAPI.segmentation.analyzeCustomers(transactions);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchSegments = createAsyncThunk(
  'ml/fetchSegments',
  async (_, { rejectWithValue }) => {
    try {
      const response = await mlAPI.segmentation.getAllSegments();
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const predictCustomerSegment = createAsyncThunk(
  'ml/predictSegment',
  async (rfmData, { rejectWithValue }) => {
    try {
      const response = await mlAPI.segmentation.predictSegment(rfmData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async Thunks for Recommendations
export const fetchPersonalizedRecommendations = createAsyncThunk(
  'ml/fetchPersonalizedRecommendations',
  async ({ userId, nRecommendations }, { rejectWithValue }) => {
    try {
      const response = await mlAPI.recommendations.getPersonalizedRecommendations(
        userId,
        nRecommendations
      );
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchTrendingProducts = createAsyncThunk(
  'ml/fetchTrendingProducts',
  async ({ interactions, nRecommendations }, { rejectWithValue }) => {
    try {
      const response = await mlAPI.recommendations.getTrendingProducts(
        interactions,
        nRecommendations
      );
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async Thunks for Analytics
export const fetchSalesForecast = createAsyncThunk(
  'ml/fetchSalesForecast',
  async ({ historicalData, periods }, { rejectWithValue }) => {
    try {
      const response = await mlAPI.analytics.getSalesForecast(historicalData, periods);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchChurnPrediction = createAsyncThunk(
  'ml/fetchChurnPrediction',
  async (customerData, { rejectWithValue }) => {
    try {
      const response = await mlAPI.analytics.getChurnPrediction(customerData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchBusinessInsights = createAsyncThunk(
  'ml/fetchBusinessInsights',
  async ({ transactions, products }, { rejectWithValue }) => {
    try {
      const response = await mlAPI.analytics.getBusinessInsights(transactions, products);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async Thunks for Sentiment Analysis
export const analyzeReviews = createAsyncThunk(
  'ml/analyzeReviews',
  async ({ reviews, productId }, { rejectWithValue }) => {
    try {
      const response = await mlAPI.sentiment.analyzeReviews(reviews, productId);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchSentimentTrends = createAsyncThunk(
  'ml/fetchSentimentTrends',
  async ({ reviews, timeframe }, { rejectWithValue }) => {
    try {
      const response = await mlAPI.sentiment.getSentimentTrends(reviews, timeframe);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Initial State
const initialState = {
  // Segmentation
  segments: [],
  segmentAnalysis: null,
  customerPrediction: null,
  
  // Recommendations
  personalizedRecommendations: [],
  trendingProducts: [],
  
  // Analytics
  salesForecast: null,
  churnPrediction: null,
  businessInsights: null,
  
  // Sentiment
  sentimentAnalysis: null,
  sentimentTrends: null,
  
  // Loading states
  loading: {
    segmentation: false,
    recommendations: false,
    analytics: false,
    sentiment: false
  },
  
  // Error states
  error: {
    segmentation: null,
    recommendations: null,
    analytics: null,
    sentiment: null
  }
};

// ML Slice
const mlSlice = createSlice({
  name: 'ml',
  initialState,
  reducers: {
    clearSegmentationData: (state) => {
      state.segments = [];
      state.segmentAnalysis = null;
      state.customerPrediction = null;
      state.error.segmentation = null;
    },
    clearRecommendations: (state) => {
      state.personalizedRecommendations = [];
      state.trendingProducts = [];
      state.error.recommendations = null;
    },
    clearAnalytics: (state) => {
      state.salesForecast = null;
      state.churnPrediction = null;
      state.businessInsights = null;
      state.error.analytics = null;
    },
    clearSentiment: (state) => {
      state.sentimentAnalysis = null;
      state.sentimentTrends = null;
      state.error.sentiment = null;
    },
    clearAllMLData: (state) => {
      return initialState;
    }
  },
  extraReducers: (builder) => {
    // Analyze Customers
    builder
      .addCase(analyzeCustomers.pending, (state) => {
        state.loading.segmentation = true;
        state.error.segmentation = null;
      })
      .addCase(analyzeCustomers.fulfilled, (state, action) => {
        state.loading.segmentation = false;
        state.segmentAnalysis = action.payload;
      })
      .addCase(analyzeCustomers.rejected, (state, action) => {
        state.loading.segmentation = false;
        state.error.segmentation = action.payload;
      });

    // Fetch Segments
    builder
      .addCase(fetchSegments.pending, (state) => {
        state.loading.segmentation = true;
        state.error.segmentation = null;
      })
      .addCase(fetchSegments.fulfilled, (state, action) => {
        state.loading.segmentation = false;
        state.segments = action.payload;
      })
      .addCase(fetchSegments.rejected, (state, action) => {
        state.loading.segmentation = false;
        state.error.segmentation = action.payload;
      });

    // Predict Segment
    builder
      .addCase(predictCustomerSegment.pending, (state) => {
        state.loading.segmentation = true;
        state.error.segmentation = null;
      })
      .addCase(predictCustomerSegment.fulfilled, (state, action) => {
        state.loading.segmentation = false;
        state.customerPrediction = action.payload;
      })
      .addCase(predictCustomerSegment.rejected, (state, action) => {
        state.loading.segmentation = false;
        state.error.segmentation = action.payload;
      });

    // Personalized Recommendations
    builder
      .addCase(fetchPersonalizedRecommendations.pending, (state) => {
        state.loading.recommendations = true;
        state.error.recommendations = null;
      })
      .addCase(fetchPersonalizedRecommendations.fulfilled, (state, action) => {
        state.loading.recommendations = false;
        state.personalizedRecommendations = action.payload;
      })
      .addCase(fetchPersonalizedRecommendations.rejected, (state, action) => {
        state.loading.recommendations = false;
        state.error.recommendations = action.payload;
      });

    // Trending Products
    builder
      .addCase(fetchTrendingProducts.pending, (state) => {
        state.loading.recommendations = true;
        state.error.recommendations = null;
      })
      .addCase(fetchTrendingProducts.fulfilled, (state, action) => {
        state.loading.recommendations = false;
        state.trendingProducts = action.payload;
      })
      .addCase(fetchTrendingProducts.rejected, (state, action) => {
        state.loading.recommendations = false;
        state.error.recommendations = action.payload;
      });

    // Sales Forecast
    builder
      .addCase(fetchSalesForecast.pending, (state) => {
        state.loading.analytics = true;
        state.error.analytics = null;
      })
      .addCase(fetchSalesForecast.fulfilled, (state, action) => {
        state.loading.analytics = false;
        state.salesForecast = action.payload;
      })
      .addCase(fetchSalesForecast.rejected, (state, action) => {
        state.loading.analytics = false;
        state.error.analytics = action.payload;
      });

    // Churn Prediction
    builder
      .addCase(fetchChurnPrediction.pending, (state) => {
        state.loading.analytics = true;
        state.error.analytics = null;
      })
      .addCase(fetchChurnPrediction.fulfilled, (state, action) => {
        state.loading.analytics = false;
        state.churnPrediction = action.payload;
      })
      .addCase(fetchChurnPrediction.rejected, (state, action) => {
        state.loading.analytics = false;
        state.error.analytics = action.payload;
      });

    // Business Insights
    builder
      .addCase(fetchBusinessInsights.pending, (state) => {
        state.loading.analytics = true;
        state.error.analytics = null;
      })
      .addCase(fetchBusinessInsights.fulfilled, (state, action) => {
        state.loading.analytics = false;
        state.businessInsights = action.payload;
      })
      .addCase(fetchBusinessInsights.rejected, (state, action) => {
        state.loading.analytics = false;
        state.error.analytics = action.payload;
      });

    // Analyze Reviews
    builder
      .addCase(analyzeReviews.pending, (state) => {
        state.loading.sentiment = true;
        state.error.sentiment = null;
      })
      .addCase(analyzeReviews.fulfilled, (state, action) => {
        state.loading.sentiment = false;
        state.sentimentAnalysis = action.payload;
      })
      .addCase(analyzeReviews.rejected, (state, action) => {
        state.loading.sentiment = false;
        state.error.sentiment = action.payload;
      });

    // Sentiment Trends
    builder
      .addCase(fetchSentimentTrends.pending, (state) => {
        state.loading.sentiment = true;
        state.error.sentiment = null;
      })
      .addCase(fetchSentimentTrends.fulfilled, (state, action) => {
        state.loading.sentiment = false;
        state.sentimentTrends = action.payload;
      })
      .addCase(fetchSentimentTrends.rejected, (state, action) => {
        state.loading.sentiment = false;
        state.error.sentiment = action.payload;
      });
  }
});

// Export actions
export const {
  clearSegmentationData,
  clearRecommendations,
  clearAnalytics,
  clearSentiment,
  clearAllMLData
} = mlSlice.actions;

// Selectors
export const selectSegments = (state) => state.ml.segments;
export const selectSegmentAnalysis = (state) => state.ml.segmentAnalysis;
export const selectCustomerPrediction = (state) => state.ml.customerPrediction;
export const selectPersonalizedRecommendations = (state) => state.ml.personalizedRecommendations;
export const selectTrendingProducts = (state) => state.ml.trendingProducts;
export const selectSalesForecast = (state) => state.ml.salesForecast;
export const selectChurnPrediction = (state) => state.ml.churnPrediction;
export const selectBusinessInsights = (state) => state.ml.businessInsights;
export const selectSentimentAnalysis = (state) => state.ml.sentimentAnalysis;
export const selectSentimentTrends = (state) => state.ml.sentimentTrends;
export const selectMLLoading = (state) => state.ml.loading;
export const selectMLError = (state) => state.ml.error;

export default mlSlice.reducer;