import React from 'react';
import { formatCurrency } from '../../lib/utils';
import { formatPriceWithDiscount } from '../../utils/currency';
import Badge from './Badge';

const ProductCard = ({ product, onAddToCart, viewMode = 'grid' }) => {
  const handleAddToCart = () => {
    onAddToCart(product);
  };

  // Handle price formatting with discount
  const getPriceDisplay = () => {
    const currentPrice = product.salePrice || product.price;
    const originalPrice = product.originalPrice || product.basePrice;
    
    if (originalPrice && originalPrice > currentPrice) {
      return formatPriceWithDiscount(originalPrice, currentPrice);
    }
    
    return {
      salePrice: formatCurrency(currentPrice),
      originalPrice: null,
      hasDiscount: false,
      discount: 0
    };
  };

  const priceInfo = getPriceDisplay();

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}>
        ★
      </span>
    ));
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
        <div className="flex">
          <div className="w-48 h-48 overflow-hidden flex-shrink-0">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="flex-1 p-6">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-semibold text-gray-900">{product.name}</h3>
              <div className="flex items-center gap-2">
                {!product.inStock && <Badge variant="error">Out of Stock</Badge>}
                {priceInfo.hasDiscount && (
                  <Badge variant="success">
                    Save {priceInfo.savings}
                  </Badge>
                )}
              </div>
            </div>
            
            <p className="text-gray-600 mb-3">{product.description}</p>
            
            <div className="flex items-center gap-4 mb-3">
              <span className="text-sm text-gray-500">Category: {product.category.name}</span>
              {product.rating && (
                <div className="flex items-center gap-1">
                  <div className="flex">{renderStars(Math.floor(product.rating))}</div>
                  <span className="text-sm text-gray-600">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>
              )}
            </div>

            {product.features && (
              <div className="flex flex-wrap gap-2 mb-4">
                {product.features.slice(0, 3).map((feature, index) => (
                  <Badge key={index} variant="secondary">{feature}</Badge>
                ))}
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-indigo-600">
                  {priceInfo.salePrice}
                </span>
                {priceInfo.hasDiscount && (
                  <span className="text-lg text-gray-500 line-through">
                    {priceInfo.originalPrice}
                  </span>
                )}
              </div>
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid view (default)
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {!product.inStock && <Badge variant="error">Out of Stock</Badge>}
          {priceInfo.hasDiscount && (
            <Badge variant="success">
              {priceInfo.discount}% OFF
            </Badge>
          )}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{product.category.name}</p>
        
        {product.rating && (
          <div className="flex items-center gap-1 mb-3">
            <div className="flex text-sm">{renderStars(Math.floor(product.rating))}</div>
            <span className="text-sm text-gray-600">
              {product.rating} ({product.reviewCount})
            </span>
          </div>
        )}

        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-xl font-bold text-indigo-600">
              {priceInfo.salePrice}
            </span>
            {priceInfo.hasDiscount && (
              <span className="text-sm text-gray-500 line-through ml-2">
                {priceInfo.originalPrice}
              </span>
            )}
          </div>
        </div>

        {product.features && (
          <div className="flex flex-wrap gap-1 mb-3">
            {product.features.slice(0, 2).map((feature, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {feature}
              </Badge>
            ))}
          </div>
        )}
        
        <button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;