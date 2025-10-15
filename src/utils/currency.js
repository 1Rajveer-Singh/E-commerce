// Currency utility for INR (Indian Rupees) - Primary currency
// Exchange rate for reference (when converting from legacy USD prices)
const USD_TO_INR_RATE = 83.20; // Updated exchange rate as of October 2025

/**
 * Convert USD price to INR
 * @param {number} usdPrice - Price in USD
 * @returns {number} - Price in INR
 */
export const convertUSDToINR = (usdPrice) => {
  if (typeof usdPrice !== 'number' || usdPrice < 0) {
    return 0;
  }
  return Math.round(usdPrice * USD_TO_INR_RATE);
};

/**
 * Format currency in INR with proper locale formatting
 * @param {number} amount - Amount in INR
 * @param {boolean} showDecimals - Whether to show decimals (default: false)
 * @returns {string} - Formatted currency string
 */
export const formatINRCurrency = (amount, showDecimals = false) => {
  if (typeof amount !== 'number' || isNaN(amount)) {
    return '₹0';
  }
  
  const options = {
    style: 'currency',
    currency: 'INR',
    currencyDisplay: 'symbol',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0
  };
  
  // Use Indian number formatting
  try {
    return new Intl.NumberFormat('en-IN', options).format(amount);
  } catch (error) {
    // Fallback formatting
    const formatted = amount.toLocaleString('en-IN', {
      minimumFractionDigits: showDecimals ? 2 : 0,
      maximumFractionDigits: showDecimals ? 2 : 0
    });
    return `₹${formatted}`;
  }
};

/**
 * Convert USD price to formatted INR string
 * @param {number} usdPrice - Price in USD
 * @param {boolean} showDecimals - Whether to show decimals
 * @returns {string} - Formatted INR currency string
 */
export const convertAndFormatPrice = (usdPrice, showDecimals = false) => {
  const inrPrice = convertUSDToINR(usdPrice);
  return formatINRCurrency(inrPrice, showDecimals);
};

/**
 * Format price with discount calculation
 * @param {number} originalUsdPrice - Original price in USD
 * @param {number} saleUsdPrice - Sale price in USD
 * @returns {object} - Object with formatted prices and discount info
 */
export const formatPriceWithDiscount = (originalUsdPrice, saleUsdPrice) => {
  const originalINR = convertUSDToINR(originalUsdPrice);
  const saleINR = convertUSDToINR(saleUsdPrice);
  const discount = originalUsdPrice > saleUsdPrice ? 
    Math.round(((originalUsdPrice - saleUsdPrice) / originalUsdPrice) * 100) : 0;
  const savingsINR = originalINR - saleINR;
  
  return {
    originalPrice: formatINRCurrency(originalINR),
    salePrice: formatINRCurrency(saleINR),
    discount,
    savings: formatINRCurrency(savingsINR),
    hasDiscount: discount > 0
  };
};

/**
 * Get current exchange rate (for display purposes)
 * @returns {number} - Current USD to INR exchange rate
 */
export const getCurrentExchangeRate = () => {
  return USD_TO_INR_RATE;
};

/**
 * Calculate cart total in INR
 * @param {Array} cartItems - Array of cart items with USD prices
 * @returns {object} - Cart totals in INR
 */
export const calculateCartTotalINR = (cartItems) => {
  const subtotalUSD = cartItems.reduce((total, item) => {
    const price = item.product?.salePrice || item.product?.price || 0;
    return total + (price * item.quantity);
  }, 0);
  
  const subtotalINR = convertUSDToINR(subtotalUSD);
  const shippingINR = subtotalINR > 4000 ? 0 : 150; // Free shipping over ₹4,000, otherwise ₹150
  const taxINR = Math.round(subtotalINR * 0.18); // 18% GST (Indian tax rate)
  const totalINR = subtotalINR + shippingINR + taxINR;
  
  return {
    subtotal: formatINRCurrency(subtotalINR),
    shipping: formatINRCurrency(shippingINR),
    tax: formatINRCurrency(taxINR),
    total: formatINRCurrency(totalINR),
    subtotalAmount: subtotalINR,
    shippingAmount: shippingINR,
    taxAmount: taxINR,
    totalAmount: totalINR
  };
};

export default {
  convertUSDToINR,
  formatINRCurrency,
  convertAndFormatPrice,
  formatPriceWithDiscount,
  getCurrentExchangeRate,
  calculateCartTotalINR
};