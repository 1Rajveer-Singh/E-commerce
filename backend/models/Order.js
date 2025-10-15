import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  orderNumber: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  orderItems: [{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    name: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    image: String,
    // Product features for ML
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category'
    },
    brand: String,
    sku: String
  }],
  shippingAddress: {
    street: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    zipCode: {
      type: String,
      required: true
    },
    country: {
      type: String,
      required: true,
      default: 'United States'
    },
    phone: String
  },
  paymentMethod: {
    type: String,
    required: true,
    enum: ['credit_card', 'debit_card', 'paypal', 'stripe', 'cash_on_delivery']
  },
  paymentResult: {
    id: String,
    status: String,
    update_time: String,
    email_address: String
  },
  taxAmount: {
    type: Number,
    required: true,
    default: 0.0,
    min: 0
  },
  shippingCost: {
    type: Number,
    required: true,
    default: 0.0,
    min: 0
  },
  discountAmount: {
    type: Number,
    default: 0.0,
    min: 0
  },
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  orderStatus: {
    type: String,
    required: true,
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'],
    default: 'pending'
  },
  isPaid: {
    type: Boolean,
    default: false
  },
  paidAt: Date,
  isDelivered: {
    type: Boolean,
    default: false
  },
  deliveredAt: Date,
  trackingNumber: String,
  carrier: String,
  estimatedDelivery: Date,
  // Customer behavior tracking
  deviceType: {
    type: String,
    enum: ['mobile', 'desktop', 'tablet']
  },
  sourceChannel: {
    type: String,
    enum: ['organic', 'paid_ads', 'social_media', 'email', 'referral', 'direct']
  },
  // ML features
  customerLifetimeValue: Number,
  churnRisk: {
    type: Number,
    min: 0,
    max: 1
  },
  notes: String,
  cancelReason: String
}, {
  timestamps: true
});

// Indexes for performance
orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ orderStatus: 1 });
orderSchema.index({ isPaid: 1, isDelivered: 1 });
orderSchema.index({ createdAt: -1 });

// Virtual for order total calculation
orderSchema.virtual('itemsTotal').get(function() {
  return this.orderItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
});

// Pre-save middleware to generate order number
orderSchema.pre('save', async function(next) {
  if (this.isNew && !this.orderNumber) {
    const count = await mongoose.model('Order').countDocuments();
    this.orderNumber = `ORD-${Date.now()}-${(count + 1).toString().padStart(6, '0')}`;
  }
  next();
});

const Order = mongoose.model('Order', orderSchema);

export default Order;
