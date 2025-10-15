import mongoose from 'mongoose';

const productInteractionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true,
    index: true
  },
  interactionType: {
    type: String,
    required: true,
    enum: ['view', 'add_to_cart', 'purchase', 'wishlist', 'review', 'search', 'compare'],
    index: true
  },
  interactionScore: {
    type: Number,
    default: 1,
    // view: 1, add_to_cart: 3, wishlist: 2, purchase: 5, review: 4
  },
  sessionId: String,
  duration: {
    type: Number, // seconds spent on product page
    default: 0
  },
  // Context
  referrer: String,
  searchQuery: String,
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  },
  // Device & Location
  deviceType: {
    type: String,
    enum: ['mobile', 'desktop', 'tablet']
  },
  location: {
    city: String,
    state: String,
    country: String
  },
  // Behavior tracking
  scrollDepth: Number, // percentage
  imageClicked: Boolean,
  videoWatched: Boolean,
  // For recommendations
  weight: {
    type: Number,
    default: 1.0
  },
  metadata: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  }
}, {
  timestamps: true
});

// Compound indexes for ML queries
productInteractionSchema.index({ user: 1, product: 1, interactionType: 1 });
productInteractionSchema.index({ user: 1, createdAt: -1 });
productInteractionSchema.index({ product: 1, interactionType: 1 });
productInteractionSchema.index({ interactionType: 1, createdAt: -1 });

// TTL index to auto-delete old interactions (optional, keep 1 year)
productInteractionSchema.index({ createdAt: 1 }, { expireAfterSeconds: 31536000 });

// Pre-save middleware to set interaction score
productInteractionSchema.pre('save', function(next) {
  const scoreMap = {
    'view': 1,
    'search': 1,
    'compare': 2,
    'wishlist': 2,
    'add_to_cart': 3,
    'review': 4,
    'purchase': 5
  };
  
  if (this.isNew && !this.interactionScore) {
    this.interactionScore = scoreMap[this.interactionType] || 1;
  }
  next();
});

const ProductInteraction = mongoose.model('ProductInteraction', productInteractionSchema);

export default ProductInteraction;
