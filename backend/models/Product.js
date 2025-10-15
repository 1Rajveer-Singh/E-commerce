import mongoose from 'mongoose';

const productVariantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  sku: {
    type: String,
    required: true,
    unique: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  salePrice: {
    type: Number,
    min: 0
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  attributes: [{
    name: {
      type: String,
      required: true
    },
    value: {
      type: String,
      required: true
    }
  }],
  images: [String],
  isActive: {
    type: Boolean,
    default: true
  }
});

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [200, 'Product name cannot exceed 200 characters']
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    required: [true, 'Product description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  shortDescription: {
    type: String,
    maxlength: [500, 'Short description cannot exceed 500 characters']
  },
  
  // Pricing
  basePrice: {
    type: Number,
    required: [true, 'Base price is required'],
    min: [0, 'Price cannot be negative']
  },
  salePrice: {
    type: Number,
    min: [0, 'Sale price cannot be negative']
  },
  costPrice: {
    type: Number,
    min: [0, 'Cost price cannot be negative']
  },
  
  // Product categorization
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Product category is required']
  },
  subcategory: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category'
  },
  brand: {
    type: String,
    required: [true, 'Brand is required'],
    trim: true
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  
  // Media
  images: [{
    url: {
      type: String,
      required: true
    },
    alt: String,
    isPrimary: {
      type: Boolean,
      default: false
    },
    publicId: String // For Cloudinary
  }],
  videos: [{
    url: String,
    title: String,
    thumbnail: String
  }],
  
  // Inventory
  sku: {
    type: String,
    required: true,
    unique: true,
    uppercase: true
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  lowStockThreshold: {
    type: Number,
    default: 10
  },
  trackQuantity: {
    type: Boolean,
    default: true
  },
  allowBackorder: {
    type: Boolean,
    default: false
  },
  
  // Product specifications
  specifications: [{
    name: {
      type: String,
      required: true
    },
    value: {
      type: String,
      required: true
    },
    group: String // e.g., 'Technical', 'Physical', 'Warranty'
  }],
  
  // Variants (for products with multiple options like size, color)
  variants: [productVariantSchema],
  hasVariants: {
    type: Boolean,
    default: false
  },
  
  // Shipping & dimensions
  weight: {
    value: Number,
    unit: {
      type: String,
      enum: ['kg', 'lb', 'g', 'oz'],
      default: 'kg'
    }
  },
  dimensions: {
    length: Number,
    width: Number,
    height: Number,
    unit: {
      type: String,
      enum: ['cm', 'in', 'mm'],
      default: 'cm'
    }
  },
  shippingClass: {
    type: String,
    enum: ['standard', 'heavy', 'fragile', 'hazardous'],
    default: 'standard'
  },
  freeShipping: {
    type: Boolean,
    default: false
  },
  
  // Status & visibility
  status: {
    type: String,
    enum: ['active', 'inactive', 'draft', 'discontinued'],
    default: 'active'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  visibility: {
    type: String,
    enum: ['public', 'private', 'password-protected'],
    default: 'public'
  },
  
  // SEO
  seo: {
    title: String,
    description: String,
    keywords: [String],
    canonicalUrl: String
  },
  
  // Reviews & ratings
  averageRating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  numReviews: {
    type: Number,
    default: 0
  },
  ratingDistribution: {
    1: { type: Number, default: 0 },
    2: { type: Number, default: 0 },
    3: { type: Number, default: 0 },
    4: { type: Number, default: 0 },
    5: { type: Number, default: 0 }
  },
  
  // Enhanced Analytics & ML features
  analytics: {
    viewCount: { type: Number, default: 0 },
    uniqueViews: { type: Number, default: 0 },
    purchaseCount: { type: Number, default: 0 },
    cartAdditions: { type: Number, default: 0 },
    cartRemovals: { type: Number, default: 0 },
    wishlistCount: { type: Number, default: 0 },
    searchAppearances: { type: Number, default: 0 },
    clickThroughRate: { type: Number, default: 0 },
    conversionRate: { type: Number, default: 0 },
    averageViewDuration: { type: Number, default: 0 },
    bounceRate: { type: Number, default: 0 },
    
    // Revenue analytics
    totalRevenue: { type: Number, default: 0 },
    averageOrderValue: { type: Number, default: 0 },
    revenuePerView: { type: Number, default: 0 },
    
    // Time-based analytics
    dailyViews: [{
      date: { type: Date },
      views: { type: Number, default: 0 },
      purchases: { type: Number, default: 0 }
    }],
    monthlyTrends: [{
      month: { type: Number, min: 1, max: 12 },
      year: { type: Number },
      views: { type: Number, default: 0 },
      sales: { type: Number, default: 0 },
      revenue: { type: Number, default: 0 }
    }],
    
    // Seasonal patterns
    seasonalData: [{
      season: { type: String, enum: ['spring', 'summer', 'monsoon', 'autumn', 'winter', 'festive'] },
      performanceScore: { type: Number, min: 0, max: 1, default: 0 },
      avgSales: { type: Number, default: 0 }
    }]
  },
  
  // AI/ML related fields
  mlFeatures: {
    popularityScore: { type: Number, min: 0, max: 1, default: 0 },
    trendingScore: { type: Number, min: 0, max: 1, default: 0 },
    qualityScore: { type: Number, min: 0, max: 1, default: 0 },
    priceCompetitiveness: { type: Number, min: 0, max: 1, default: 0 },
    customerSatisfaction: { type: Number, min: 0, max: 1, default: 0 },
    churnRisk: { type: Number, min: 0, max: 1, default: 0 },
    crossSellPotential: { type: Number, min: 0, max: 1, default: 0 },
    
    // Customer affinity scores
    segmentAffinity: [{
      segment: { 
        type: String,
        enum: ['champions', 'loyal_customers', 'potential_loyalists', 'new_customers', 'promising', 'need_attention', 'about_to_sleep', 'at_risk', 'cannot_lose_them', 'hibernating']
      },
      affinityScore: { type: Number, min: 0, max: 1, default: 0 }
    }],
    
    // Product similarity vectors (for recommendation engine)
    featureVector: [Number], // Embedding vector for similarity calculations
    categoryVector: [Number],
    priceVector: [Number],
    
    // A/B testing data
    testGroups: [{
      testName: String,
      groupName: String,
      performance: Number,
      isActive: { type: Boolean, default: false }
    }]
  },
  
  // Advanced recommendation fields
  recommendedProducts: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    relevanceScore: { type: Number, min: 0, max: 1 },
    recommendationType: { 
      type: String, 
      enum: ['similar', 'complementary', 'frequently_bought', 'trending', 'personalized'] 
    }
  }],
  
  // Targeting and personalization
  targetCustomerSegments: [{
    segment: {
      type: String,
      enum: ['champions', 'loyal_customers', 'potential_loyalists', 'new_customers', 'promising', 'need_attention', 'about_to_sleep', 'at_risk', 'cannot_lose_them', 'hibernating']
    },
    priority: { type: Number, min: 1, max: 10, default: 5 }
  }],
  
  // Dynamic pricing data
  pricingHistory: [{
    price: Number,
    date: { type: Date, default: Date.now },
    reason: String, // 'demand', 'competitor', 'inventory', 'promotion'
    performance: {
      views: Number,
      sales: Number,
      conversionRate: Number
    }
  }],
  
  // Publishing dates
  publishedAt: {
    type: Date,
    default: Date.now
  },
  launchDate: Date,
  discontinuedAt: Date,
  
  // Vendor info (for marketplace functionality)
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  
  // Additional metadata
  metadata: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Create indexes
productSchema.index({ name: 'text', description: 'text', brand: 'text' });
productSchema.index({ category: 1 });
productSchema.index({ brand: 1 });
productSchema.index({ status: 1 });
productSchema.index({ basePrice: 1 });
productSchema.index({ averageRating: -1 });
productSchema.index({ createdAt: -1 });
productSchema.index({ publishedAt: -1 });
productSchema.index({ isFeatured: -1 });
productSchema.index({ 'variants.sku': 1 });

// Virtual for effective price (considering sale price)
productSchema.virtual('effectivePrice').get(function() {
  return this.salePrice && this.salePrice < this.basePrice ? this.salePrice : this.basePrice;
});

// Virtual for discount percentage
productSchema.virtual('discountPercentage').get(function() {
  if (this.salePrice && this.salePrice < this.basePrice) {
    return Math.round(((this.basePrice - this.salePrice) / this.basePrice) * 100);
  }
  return 0;
});

// Virtual for stock status
productSchema.virtual('stockStatus').get(function() {
  if (!this.trackQuantity) return 'in-stock';
  if (this.stock === 0) return 'out-of-stock';
  if (this.stock <= this.lowStockThreshold) return 'low-stock';
  return 'in-stock';
});

// Virtual for primary image
productSchema.virtual('primaryImage').get(function() {
  const primary = this.images.find(img => img.isPrimary);
  return primary || (this.images.length > 0 ? this.images[0] : null);
});

// Virtual to populate reviews
productSchema.virtual('reviews', {
  ref: 'Review',
  localField: '_id',
  foreignField: 'product'
});

// Pre-save middleware to generate slug
productSchema.pre('save', function(next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-zA-Z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }
  next();
});

// Pre-save middleware to set primary image
productSchema.pre('save', function(next) {
  if (this.images && this.images.length > 0) {
    const hasPrimary = this.images.some(img => img.isPrimary);
    if (!hasPrimary) {
      this.images[0].isPrimary = true;
    }
  }
  next();
});

// Static method to get featured products
productSchema.statics.getFeatured = function(limit = 10) {
  return this.find({ 
    isFeatured: true, 
    status: 'active',
    isActive: true 
  })
  .sort({ createdAt: -1 })
  .limit(limit)
  .populate('category', 'name slug')
  .populate('reviews', 'rating comment user createdAt');
};

// Static method to search products
productSchema.statics.search = function(query, options = {}) {
  const {
    category,
    brand,
    minPrice,
    maxPrice,
    rating,
    inStock,
    sort = '-createdAt',
    limit = 20,
    skip = 0
  } = options;

  let searchQuery = {
    status: 'active',
    isActive: true
  };

  // Text search
  if (query) {
    searchQuery.$text = { $search: query };
  }

  // Category filter
  if (category) {
    searchQuery.category = category;
  }

  // Brand filter
  if (brand) {
    searchQuery.brand = new RegExp(brand, 'i');
  }

  // Price range filter
  if (minPrice !== undefined || maxPrice !== undefined) {
    searchQuery.basePrice = {};
    if (minPrice !== undefined) searchQuery.basePrice.$gte = minPrice;
    if (maxPrice !== undefined) searchQuery.basePrice.$lte = maxPrice;
  }

  // Rating filter
  if (rating) {
    searchQuery.averageRating = { $gte: rating };
  }

  // Stock filter
  if (inStock) {
    searchQuery.stock = { $gt: 0 };
  }

  return this.find(searchQuery)
    .sort(sort)
    .skip(skip)
    .limit(limit)
    .populate('category', 'name slug')
    .populate('vendor', 'firstName lastName companyName');
};

// Method to update rating
productSchema.methods.updateRating = async function() {
  const Review = mongoose.model('Review');
  const reviews = await Review.find({ product: this._id });
  
  if (reviews.length > 0) {
    const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
    this.averageRating = totalRating / reviews.length;
    this.numReviews = reviews.length;
    
    // Update rating distribution
    this.ratingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    reviews.forEach(review => {
      this.ratingDistribution[review.rating]++;
    });
  } else {
    this.averageRating = 0;
    this.numReviews = 0;
    this.ratingDistribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  }
  
  await this.save();
};

export default mongoose.model('Product', productSchema);