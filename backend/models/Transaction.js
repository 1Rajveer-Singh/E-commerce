import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  transactionDate: {
    type: Date,
    required: true,
    default: Date.now,
    index: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  itemsPurchased: {
    type: Number,
    required: true,
    default: 1,
    min: 1
  },
  productIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  // RFM Metrics (calculated)
  rfmMetrics: {
    recency: Number,  // Days since last purchase
    frequency: Number, // Number of transactions
    monetary: Number,  // Total spend
    rfmScore: Number   // Combined RFM score
  },
  // ML Features
  customerSegment: {
    type: String,
    enum: ['Champions', 'Loyal Customers', 'Potential Loyalists', 'At Risk', 'Lost Customers', null],
    default: null
  },
  segmentConfidence: {
    type: Number,
    min: 0,
    max: 1
  },
  // Payment Information
  paymentMethod: {
    type: String,
    enum: ['credit_card', 'debit_card', 'paypal', 'stripe', 'cash_on_delivery'],
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded'],
    default: 'pending'
  },
  // Location
  location: {
    city: String,
    state: String,
    country: String
  },
  // Device & Channel
  device: {
    type: String,
    enum: ['mobile', 'desktop', 'tablet'],
    default: 'desktop'
  },
  channel: {
    type: String,
    enum: ['website', 'mobile_app', 'in_store'],
    default: 'website'
  },
  metadata: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  }
}, {
  timestamps: true
});

// Indexes for performance
transactionSchema.index({ customerId: 1, transactionDate: -1 });
transactionSchema.index({ customerSegment: 1 });
transactionSchema.index({ transactionDate: -1 });
transactionSchema.index({ 'rfmMetrics.rfmScore': -1 });

// Virtual for customer info
transactionSchema.virtual('customer', {
  ref: 'User',
  localField: 'customerId',
  foreignField: '_id',
  justOne: true
});

const Transaction = mongoose.model('Transaction', transactionSchema);

export default Transaction;
