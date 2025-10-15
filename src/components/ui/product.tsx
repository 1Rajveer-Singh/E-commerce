import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { cn, formatCurrency } from '../../lib/utils';
import { Badge, Button, Card } from './index';

// Product Card Component
export interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    brand: string;
    price: number;
    originalPrice?: number;
    images: Array<{ url: string; alt: string }>;
    rating?: number;
    reviewCount?: number;
    inStock: boolean;
    badges?: string[];
    category?: string;
    isWishlisted?: boolean;
    discount?: number;
  };
  variant?: 'default' | 'compact' | 'featured';
  onAddToCart?: (productId: string) => void;
  onWishlistToggle?: (productId: string) => void;
  onQuickView?: (productId: string) => void;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  variant = 'default',
  onAddToCart,
  onWishlistToggle,
  onQuickView,
  className,
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const renderRating = () => {
    if (!product.rating) return null;
    
    return (
      <div className="flex items-center gap-1">
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className={cn(
                'w-4 h-4',
                star <= product.rating! ? 'text-warning-400 fill-current' : 'text-gray-300'
              )}
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        {product.reviewCount && (
          <span className="text-sm text-gray-500">({product.reviewCount})</span>
        )}
      </div>
    );
  };

  const variants = {
    default: 'w-full max-w-sm',
    compact: 'w-full max-w-xs',
    featured: 'w-full max-w-md',
  };

  return (
    <Link to={`/product/${product._id}`} className="block">
      <Card 
        className={cn(
          'group relative overflow-hidden transition-all duration-300 hover:shadow-lg',
          variants[variant],
          className
        )}
        hover
      >
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-100">
        {product.images && product.images.length > 0 && (
          <>
            <img
              src={product.images[currentImageIndex]?.url}
              alt={product.images[currentImageIndex]?.alt || product.name}
              className={cn(
                'w-full h-full object-cover transition-all duration-300 group-hover:scale-105',
                !imageLoaded && 'opacity-0'
              )}
              onLoad={() => setImageLoaded(true)}
            />
            
            {/* Image Navigation Dots */}
            {product.images.length > 1 && (
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setCurrentImageIndex(index);
                    }}
                    className={cn(
                      'w-2 h-2 rounded-full transition-all',
                      index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                    )}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {!product.inStock && (
            <Badge variant="danger" size="sm">Out of Stock</Badge>
          )}
          {discountPercentage > 0 && (
            <Badge variant="urgency" size="sm">-{discountPercentage}%</Badge>
          )}
          {product.badges?.map((badge, index) => (
            <Badge key={index} variant="primary" size="sm">{badge}</Badge>
          ))}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onWishlistToggle?.(product._id);
          }}
          className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-200 opacity-0 group-hover:opacity-100"
        >
          <svg 
            className={cn(
              'w-4 h-4 transition-colors',
              product.isWishlisted ? 'text-red-500 fill-current' : 'text-gray-600'
            )}
            viewBox="0 0 24 24"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        {/* Quick View Button */}
        <Button
          variant="secondary"
          size="sm"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onQuickView?.(product._id);
          }}
          className="absolute bottom-3 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200"
        >
          Quick View
        </Button>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-3">
        {/* Category & Brand */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">{product.category}</span>
          <span className="font-medium text-gray-700">{product.brand}</span>
        </div>

        {/* Product Name */}
        <h3 className="font-semibold text-gray-900 line-clamp-2 leading-tight">
          {product.name}
        </h3>

        {/* Rating */}
        {renderRating()}

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button
          variant={product.inStock ? 'primary' : 'secondary'}
          size="md"
          fullWidth
          disabled={!product.inStock}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onAddToCart?.(product._id);
          }}
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </Button>
      </div>
    </Card>
    </Link>
  );
};

// Product Quick View Modal
export interface ProductQuickViewProps {
  product: {
    _id: string;
    name: string;
    brand: string;
    price: number;
    originalPrice?: number;
    images: Array<{ url: string; alt: string }>;
    description: string;
    specifications?: Record<string, string>;
    variants?: Array<{
      name: string;
      options: string[];
    }>;
    inStock: boolean;
  };
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (productId: string, quantity: number, variants: Record<string, string>) => void;
}

export const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
}) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});

  const handleAddToCart = () => {
    onAddToCart(product._id, quantity, selectedVariants);
    onClose();
  };

  return (
    <div className={cn(
      'fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300',
      isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
    )}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="flex h-full">
          {/* Image Section */}
          <div className="flex-1 bg-gray-50 p-6">
            <div className="aspect-square mb-4">
              <img
                src={product.images[selectedImage]?.url}
                alt={product.images[selectedImage]?.alt || product.name}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={cn(
                      'aspect-square rounded-lg overflow-hidden border-2 transition-colors',
                      index === selectedImage ? 'border-primary-500' : 'border-transparent'
                    )}
                  >
                    <img
                      src={image.url}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info Section */}
          <div className="flex-1 p-6 overflow-y-auto">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">{product.brand}</p>
                <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-gray-900">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-gray-500 line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Variants */}
            {product.variants?.map((variant) => (
              <div key={variant.name} className="mb-4">
                <label className="block text-sm font-medium text-gray-900 mb-2">
                  {variant.name}
                </label>
                <div className="flex gap-2 flex-wrap">
                  {variant.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => setSelectedVariants(prev => ({
                        ...prev,
                        [variant.name]: option
                      }))}
                      className={cn(
                        'px-3 py-2 border rounded-lg text-sm font-medium transition-colors',
                        selectedVariants[variant.name] === option
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-300 hover:border-gray-400'
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-900 mb-2">
                Quantity
              </label>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                  </svg>
                </button>
                <span className="text-lg font-medium w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              variant={product.inStock ? 'primary' : 'secondary'}
              size="lg"
              fullWidth
              disabled={!product.inStock}
              onClick={handleAddToCart}
            >
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Product Filter Sidebar
export interface FilterOption {
  id: string;
  label: string;
  count?: number;
}

export interface ProductFiltersProps {
  categories: FilterOption[];
  brands: FilterOption[];
  priceRange: { min: number; max: number };
  selectedFilters: {
    categories: string[];
    brands: string[];
    priceMin: number;
    priceMax: number;
    inStock: boolean;
    rating?: number;
  };
  onFilterChange: (filters: any) => void;
  onClearAll: () => void;
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  categories,
  brands,
  priceRange,
  selectedFilters,
  onFilterChange,
  onClearAll,
}) => {
  const handleCategoryChange = (categoryId: string) => {
    const categories = selectedFilters.categories.includes(categoryId)
      ? selectedFilters.categories.filter(id => id !== categoryId)
      : [...selectedFilters.categories, categoryId];
    
    onFilterChange({ ...selectedFilters, categories });
  };

  const handleBrandChange = (brandId: string) => {
    const brands = selectedFilters.brands.includes(brandId)
      ? selectedFilters.brands.filter(id => id !== brandId)
      : [...selectedFilters.brands, brandId];
    
    onFilterChange({ ...selectedFilters, brands });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        <button
          onClick={onClearAll}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          Clear All
        </button>
      </div>

      {/* Categories */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-900 mb-3">Categories</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <label key={category.id} className="flex items-center">
              <input
                type="checkbox"
                checked={selectedFilters.categories.includes(category.id)}
                onChange={() => handleCategoryChange(category.id)}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="ml-3 text-sm text-gray-700 flex-1">{category.label}</span>
              {category.count && (
                <span className="text-xs text-gray-500">({category.count})</span>
              )}
            </label>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-900 mb-3">Brands</h4>
        <div className="space-y-2">
          {brands.map((brand) => (
            <label key={brand.id} className="flex items-center">
              <input
                type="checkbox"
                checked={selectedFilters.brands.includes(brand.id)}
                onChange={() => handleBrandChange(brand.id)}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="ml-3 text-sm text-gray-700 flex-1">{brand.label}</span>
              {brand.count && (
                <span className="text-xs text-gray-500">({brand.count})</span>
              )}
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-900 mb-3">Price Range</h4>
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="number"
              placeholder="Min"
              value={selectedFilters.priceMin}
              onChange={(e) => onFilterChange({ 
                ...selectedFilters, 
                priceMin: Number(e.target.value) 
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
            <input
              type="number"
              placeholder="Max"
              value={selectedFilters.priceMax}
              onChange={(e) => onFilterChange({ 
                ...selectedFilters, 
                priceMax: Number(e.target.value) 
              })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>
      </div>

      {/* In Stock */}
      <div className="mb-6">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={selectedFilters.inStock}
            onChange={(e) => onFilterChange({ 
              ...selectedFilters, 
              inStock: e.target.checked 
            })}
            className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="ml-3 text-sm text-gray-700">In Stock Only</span>
        </label>
      </div>

      {/* Rating */}
      <div>
        <h4 className="font-medium text-gray-900 mb-3">Minimum Rating</h4>
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rating) => (
            <label key={rating} className="flex items-center">
              <input
                type="radio"
                name="rating"
                checked={selectedFilters.rating === rating}
                onChange={() => onFilterChange({ 
                  ...selectedFilters, 
                  rating: selectedFilters.rating === rating ? undefined : rating 
                })}
                className="border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              <div className="ml-3 flex items-center">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className={cn(
                        'w-4 h-4',
                        star <= rating ? 'text-warning-400 fill-current' : 'text-gray-300'
                      )}
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="ml-1 text-sm text-gray-600">& up</span>
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};