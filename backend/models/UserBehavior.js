import mongoose from 'mongoose';

const userBehaviorSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  sessionId: {
    type: String,
    required: true,
    index: true
  },
  // Page/Product interaction events
  events: [{
    eventType: {
      type: String,
      enum: [
        'page_view', 'product_view', 'category_view', 'search',
        'add_to_cart', 'remove_from_cart', 'add_to_wishlist', 'remove_from_wishlist',
        'checkout_start', 'checkout_complete', 'purchase',
        'login', 'logout', 'register', 'email_open', 'email_click',
        'review_write', 'review_read', 'filter_apply', 'sort_apply'
      ],
      required: true
    },
    timestamp: {
      type: Date,
      default: Date.now,
      index: true
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category'
    },
    searchQuery: String,
    metadata: {
      price: Number,
      discount: Number,
      page: String,
      referrer: String,
      userAgent: String,
      deviceType: String,
      duration: Number, // Time spent on page/product
      scrollDepth: Number,
      clickPosition: {
        x: Number,
        y: Number
      }
    }
  }],
  
  // Session summary data
  sessionSummary: {
    startTime: { type: Date, default: Date.now },
    endTime: Date,
    duration: Number, // in seconds
    pageViews: { type: Number, default: 0 },
    productsViewed: { type: Number, default: 0 },
    categoriesExplored: [String],
    searchQueries: [String],
    cartItems: { type: Number, default: 0 },
    wishlistItems: { type: Number, default: 0 },
    conversionEvent: {
      type: String,
      enum: ['none', 'add_to_cart', 'checkout', 'purchase']
    },
    deviceInfo: {
      type: String,
      browser: String,
      os: String,
      screenSize: String
    },
    location: {
      country: { type: String, default: 'India' },
      state: String,
      city: String,
      ipAddress: String
    }
  },
  
  // ML-ready features
  features: {
    // Temporal features
    hourOfDay: { type: Number, min: 0, max: 23 },
    dayOfWeek: { type: Number, min: 0, max: 6 }, // 0 = Sunday
    dayOfMonth: { type: Number, min: 1, max: 31 },
    monthOfYear: { type: Number, min: 1, max: 12 },
    
    // Behavioral features
    avgTimeOnProduct: Number,
    clickThroughRate: Number,
    bounceRate: Number,
    pagesPerSession: Number,
    
    // Purchase intent signals
    priceComparisons: { type: Number, default: 0 },
    reviewsRead: { type: Number, default: 0 },
    specificationsViewed: { type: Number, default: 0 },
    cartAbandonment: { type: Boolean, default: false }
  }
}, {
  timestamps: true,
  // Index for efficient querying
  index: {
    userId: 1,
    'sessionSummary.startTime': -1
  }
});

// Compound indexes for analytics
userBehaviorSchema.index({ userId: 1, 'events.timestamp': -1 });
userBehaviorSchema.index({ userId: 1, 'events.eventType': 1 });
userBehaviorSchema.index({ 'events.productId': 1, 'events.eventType': 1 });

// Methods for analytics
userBehaviorSchema.methods.getConversionFunnel = function() {
  const events = this.events;
  return {
    views: events.filter(e => e.eventType === 'product_view').length,
    cartAdds: events.filter(e => e.eventType === 'add_to_cart').length,
    checkouts: events.filter(e => e.eventType === 'checkout_start').length,
    purchases: events.filter(e => e.eventType === 'purchase').length
  };
};

userBehaviorSchema.methods.getCategoryPreferences = function() {
  const categoryViews = {};
  this.events
    .filter(e => e.eventType === 'category_view' && e.categoryId)
    .forEach(event => {
      const categoryId = event.categoryId.toString();
      categoryViews[categoryId] = (categoryViews[categoryId] || 0) + 1;
    });
  return categoryViews;
};

// Static methods for ML analysis
userBehaviorSchema.statics.getUserSegmentationData = async function(userId, days = 90) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  const behaviors = await this.find({
    userId,
    'sessionSummary.startTime': { $gte: startDate }
  });
  
  let totalSessions = behaviors.length;
  let totalDuration = 0;
  let totalPageViews = 0;
  let totalProducts = 0;
  let conversions = 0;
  
  behaviors.forEach(behavior => {
    totalDuration += behavior.sessionSummary.duration || 0;
    totalPageViews += behavior.sessionSummary.pageViews || 0;
    totalProducts += behavior.sessionSummary.productsViewed || 0;
    if (['add_to_cart', 'checkout', 'purchase'].includes(behavior.sessionSummary.conversionEvent)) {
      conversions++;
    }
  });
  
  return {
    totalSessions,
    avgSessionDuration: totalSessions > 0 ? totalDuration / totalSessions : 0,
    avgPageViews: totalSessions > 0 ? totalPageViews / totalSessions : 0,
    avgProductsViewed: totalSessions > 0 ? totalProducts / totalSessions : 0,
    conversionRate: totalSessions > 0 ? conversions / totalSessions : 0,
    engagementScore: (totalPageViews * 0.3) + (totalProducts * 0.4) + (conversions * 0.3)
  };
};

export default mongoose.model('UserBehavior', userBehaviorSchema);