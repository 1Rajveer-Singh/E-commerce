// INR Currency Configuration for Indian E-commerce
// Primary currency: Indian Rupees (₹)

export const CURRENCY_CONFIG = {
  // Primary currency settings
  primary: {
    code: 'INR',
    symbol: '₹',
    name: 'Indian Rupee',
    locale: 'en-IN',
    position: 'before' // ₹1,000 vs 1,000₹
  },
  
  // Regional pricing tiers (in INR)
  priceTiers: {
    budget: { min: 500, max: 5000, label: 'Budget-Friendly' },
    mid: { min: 5001, max: 25000, label: 'Mid-Range' },
    premium: { min: 25001, max: 75000, label: 'Premium' },
    luxury: { min: 75001, max: Infinity, label: 'Luxury' }
  },
  
  // Shipping configuration (INR)
  shipping: {
    freeThreshold: 4000, // Free shipping over ₹4,000
    standardRate: 150,   // Standard shipping ₹150
    expressRate: 300,    // Express shipping ₹300
    codCharges: 50       // Cash on Delivery charges ₹50
  },
  
  // Tax configuration (India-specific)
  tax: {
    gst: 0.18,          // 18% GST (Goods and Services Tax)
    luxury: 0.28,       // 28% for luxury items
    essential: 0.05     // 5% for essential items
  },
  
  // Discount configurations
  discounts: {
    bulk: {
      tier1: { min: 10000, discount: 0.05, label: '5% off on ₹10,000+' },
      tier2: { min: 25000, discount: 0.10, label: '10% off on ₹25,000+' },
      tier3: { min: 50000, discount: 0.15, label: '15% off on ₹50,000+' }
    },
    festive: {
      diwali: 0.25,     // 25% Diwali discount
      holi: 0.15,       // 15% Holi discount
      dussehra: 0.20    // 20% Dussehra discount
    }
  },
  
  // Payment methods popular in India
  paymentMethods: {
    upi: { name: 'UPI', fee: 0, popular: true },
    netbanking: { name: 'Net Banking', fee: 0, popular: true },
    card: { name: 'Credit/Debit Card', fee: 0.02, popular: true },
    cod: { name: 'Cash on Delivery', fee: 50, popular: true },
    wallets: { name: 'Digital Wallets', fee: 0, popular: true },
    emi: { name: 'EMI Options', fee: 0.12, popular: false } // 12% annual interest
  },
  
  // Regional preferences
  regional: {
    preferredFormats: {
      price: '₹X,XX,XXX',      // Indian number format
      decimal: false,          // Generally no decimals for INR
      thousands: ',',          // Comma separator
      lakhs: true             // Use lakh/crore notation for large amounts
    }
  }
};

/**
 * Format price according to Indian standards
 * @param {number} amount - Amount in INR
 * @param {object} options - Formatting options
 * @returns {string} - Formatted price string
 */
export const formatIndianPrice = (amount, options = {}) => {
  const {
    showDecimals = false,
    useLakhCrore = false,
    showSymbol = true,
    compact = false
  } = options;
  
  if (typeof amount !== 'number' || isNaN(amount) || amount < 0) {
    return showSymbol ? '₹0' : '0';
  }
  
  // For very large amounts, use lakh/crore notation
  if (useLakhCrore && amount >= 100000) {
    if (amount >= 10000000) { // 1 crore
      const crores = amount / 10000000;
      const formatted = crores.toFixed(crores >= 10 ? 0 : 1);
      return `${showSymbol ? '₹' : ''}${formatted} Cr`;
    } else { // 1 lakh
      const lakhs = amount / 100000;
      const formatted = lakhs.toFixed(lakhs >= 10 ? 0 : 1);
      return `${showSymbol ? '₹' : ''}${formatted} L`;
    }
  }
  
  // Standard formatting
  const options_intl = {
    style: showSymbol ? 'currency' : 'decimal',
    currency: 'INR',
    currencyDisplay: 'symbol',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
    notation: compact && amount >= 100000 ? 'compact' : 'standard'
  };
  
  try {
    return new Intl.NumberFormat('en-IN', options_intl).format(amount);
  } catch (error) {
    // Fallback formatting
    const formatted = amount.toLocaleString('en-IN', {
      minimumFractionDigits: showDecimals ? 2 : 0,
      maximumFractionDigits: showDecimals ? 2 : 0
    });
    return showSymbol ? `₹${formatted}` : formatted;
  }
};

/**
 * Calculate price with Indian GST
 * @param {number} basePrice - Price before tax
 * @param {string} category - Product category for tax rate
 * @returns {object} - Price breakdown with GST
 */
export const calculateIndianTax = (basePrice, category = 'standard') => {
  let gstRate = CURRENCY_CONFIG.tax.gst; // Default 18%
  
  // Adjust GST based on category
  switch (category.toLowerCase()) {
    case 'luxury':
    case 'electronics':
      gstRate = CURRENCY_CONFIG.tax.luxury; // 28%
      break;
    case 'essential':
    case 'books':
    case 'food':
      gstRate = CURRENCY_CONFIG.tax.essential; // 5%
      break;
    default:
      gstRate = CURRENCY_CONFIG.tax.gst; // 18%
  }
  
  const gstAmount = Math.round(basePrice * gstRate);
  const totalWithGST = basePrice + gstAmount;
  
  return {
    basePrice: formatIndianPrice(basePrice),
    gstRate: Math.round(gstRate * 100),
    gstAmount: formatIndianPrice(gstAmount),
    totalPrice: formatIndianPrice(totalWithGST),
    basePriceAmount: basePrice,
    gstAmountNumber: gstAmount,
    totalPriceAmount: totalWithGST
  };
};

/**
 * Get appropriate discount based on cart value
 * @param {number} cartTotal - Total cart value in INR
 * @returns {object} - Applicable discount info
 */
export const getBulkDiscount = (cartTotal) => {
  const { bulk } = CURRENCY_CONFIG.discounts;
  
  for (const tier of Object.values(bulk).reverse()) {
    if (cartTotal >= tier.min) {
      const discountAmount = Math.round(cartTotal * tier.discount);
      const finalAmount = cartTotal - discountAmount;
      
      return {
        applicable: true,
        tier: tier.label,
        discountPercent: Math.round(tier.discount * 100),
        discountAmount: formatIndianPrice(discountAmount),
        finalAmount: formatIndianPrice(finalAmount),
        savings: formatIndianPrice(discountAmount),
        discountAmountNumber: discountAmount,
        finalAmountNumber: finalAmount
      };
    }
  }
  
  // Find next tier
  const nextTier = Object.values(bulk).find(tier => cartTotal < tier.min);
  const needed = nextTier ? nextTier.min - cartTotal : 0;
  
  return {
    applicable: false,
    nextTier: nextTier?.label || null,
    amountNeeded: needed > 0 ? formatIndianPrice(needed) : null,
    amountNeededNumber: needed
  };
};

export default {
  CURRENCY_CONFIG,
  formatIndianPrice,
  calculateIndianTax,
  getBulkDiscount
};