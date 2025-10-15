import React from 'react';
import { Link } from 'react-router-dom';
import {
  HeartIcon,
  ShoppingCartIcon,
  EyeIcon,
  ShareIcon,
  TrashIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon, StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';
import { useResponsive, TouchButton } from '../utils/responsive';

const MobileProductCard = ({ 
  product, 
  isSelected, 
  onSelect, 
  onWishlistToggle, 
  onAddToCart, 
  onShare, 
  onRemove,
  showCheckbox = false,
  viewMode = 'grid'
}) => {
  const { isMobile, isTablet } = useResponsive();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const renderStars = (rating) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <StarSolidIcon
            key={star}
            className={`h-3 w-3 ${
              star <= Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  if (viewMode === 'list' && (isMobile || isTablet)) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex space-x-4">
          {/* Checkbox */}
          {showCheckbox && (
            <div className="flex-shrink-0 flex items-start pt-2">
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => onSelect(product.id)}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-5 w-5"
              />
            </div>
          )}

          {/* Product Image */}
          <div className="flex-shrink-0">
            <Link to={`/product/${product.id}`}>
              <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>
          </div>

          {/* Product Info */}
          <div className="flex-1 min-w-0">
            <Link to={`/product/${product.id}`}>
              <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-1">
                {product.name}
              </h3>
            </Link>
            
            <p className="text-xs text-gray-600 mb-2">{product.brand}</p>

            {/* Rating */}
            <div className="flex items-center space-x-2 mb-2">
              {renderStars(product.rating)}
              <span className="text-xs text-gray-600">
                ({product.reviewCount})
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-2 mb-3">
              <span className="text-sm font-bold text-gray-900">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-gray-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              {product.discount > 0 && (
                <span className="text-xs bg-red-100 text-red-800 px-1.5 py-0.5 rounded">
                  -{product.discount}%
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center justify-between">
              <span className={`text-xs px-2 py-1 rounded-full ${
                product.inStock 
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>

              {/* Actions */}
              <div className="flex items-center space-x-2">
                <TouchButton
                  size="sm"
                  onClick={() => onAddToCart(product)}
                  disabled={!product.inStock}
                  className="text-xs px-3 py-1"
                >
                  Add
                </TouchButton>
                <button
                  onClick={() => onRemove(product.id)}
                  className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid view (default)
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Product Image */}
      <div className="relative">
        {/* Checkbox */}
        {showCheckbox && (
          <div className="absolute top-3 left-3 z-10">
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => onSelect(product.id)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-5 w-5 bg-white shadow-sm"
            />
          </div>
        )}

        <Link to={`/product/${product.id}`}>
          <div className={`bg-gray-100 ${isMobile ? 'aspect-square' : 'aspect-[4/3]'}`}>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
        </Link>

        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute top-3 right-3">
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              -{product.discount}%
            </span>
          </div>
        )}

        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center opacity-0 hover:opacity-100">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onShare(product)}
              className="bg-white text-gray-800 p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ShareIcon className="h-4 w-4" />
            </button>
            <Link
              to={`/product/${product.id}`}
              className="bg-white text-gray-800 p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <EyeIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Out of Stock Overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center">
            <span className="bg-white text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className={`p-4 ${isMobile ? 'p-3' : ''}`}>
        <Link to={`/product/${product.id}`}>
          <h3 className={`font-semibold text-gray-900 line-clamp-2 mb-2 ${
            isMobile ? 'text-sm' : 'text-base'
          }`}>
            {product.name}
          </h3>
        </Link>
        
        <p className={`text-gray-600 mb-2 ${isMobile ? 'text-xs' : 'text-sm'}`}>
          {product.brand}
        </p>

        {/* Rating */}
        <div className="flex items-center space-x-2 mb-3">
          {renderStars(product.rating)}
          <span className={`text-gray-600 ${isMobile ? 'text-xs' : 'text-sm'}`}>
            ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2 mb-3">
          <span className={`font-bold text-gray-900 ${isMobile ? 'text-base' : 'text-lg'}`}>
            {formatPrice(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <span className={`text-gray-500 line-through ${isMobile ? 'text-xs' : 'text-sm'}`}>
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Stock Status & Price Drop */}
        <div className="flex items-center justify-between mb-4">
          <span className={`text-xs px-2 py-1 rounded-full ${
            product.inStock 
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}>
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
          
          {product.priceDropAlert && (
            <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">
              Price Drop!
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          <TouchButton
            onClick={() => onAddToCart(product)}
            disabled={!product.inStock}
            className={`flex-1 ${isMobile ? 'text-sm py-2' : 'py-3'}`}
          >
            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </TouchButton>
          <button
            onClick={() => onRemove(product.id)}
            className={`text-gray-400 hover:text-red-500 transition-colors ${
              isMobile ? 'p-2' : 'p-3'
            }`}
          >
            <TrashIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Additional Info for Mobile */}
        {isMobile && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Added {product.dateAdded}</span>
              {product.lastPriceCheck && (
                <span>Price checked {product.lastPriceCheck}</span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MobileProductCard;
export { MobileProductCard };