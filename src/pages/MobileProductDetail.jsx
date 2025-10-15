import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  HeartIcon,
  ShareIcon,
  ShoppingCartIcon,
  StarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MinusIcon,
  PlusIcon,
  TruckIcon,
  ShieldCheckIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon, StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';
import { useResponsive, TouchButton, useTouch } from '../utils/responsive';
import ProductReviews from '../components/ProductReviews';
import ProductRecommendations from '../components/ProductRecommendations';
import toast from 'react-hot-toast';

const MobileProductDetail = () => {
  const { id } = useParams();
  const { isMobile, isTablet } = useResponsive();
  const [product, setProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [showImageViewer, setShowImageViewer] = useState(false);

  // Touch gestures for image gallery
  const handleImageSwipe = (direction) => {
    if (!product) return;
    
    if (direction === 'left' && selectedImage < product.images.length - 1) {
      setSelectedImage(selectedImage + 1);
    } else if (direction === 'right' && selectedImage > 0) {
      setSelectedImage(selectedImage - 1);
    }
  };

  const touchEvents = useTouch(handleImageSwipe);

  // Mock product data
  useEffect(() => {
    const mockProduct = {
      id: id,
      name: 'iPhone 15 Pro Max',
      brand: 'Apple',
      price: 1199.99,
      originalPrice: 1299.99,
      discount: 8,
      rating: 4.8,
      reviewCount: 1247,
      inStock: true,
      stockCount: 5,
      images: [
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800',
        'https://images.unsplash.com/photo-1611532736488-79b8c2d77e34?w=800',
        'https://images.unsplash.com/photo-1611532736430-7e5c1a8d1b68?w=800',
        'https://images.unsplash.com/photo-1592750475571-c4f1f60a9284?w=800'
      ],
      description: 'The iPhone 15 Pro Max features a stunning titanium design, advanced camera system, and powerful A17 Pro chip for unmatched performance.',
      features: [
        'A17 Pro chip with 6-core GPU',
        'Pro camera system with 48MP main camera',
        'Titanium design with textured matte glass back',
        'Up to 29 hours of video playback',
        'Dynamic Island with expanded functionality',
        'USB-C connector with USB 3 support'
      ],
      specifications: {
        'Display': '6.7-inch Super Retina XDR OLED',
        'Chip': 'A17 Pro',
        'Storage': '256GB',
        'Camera': '48MP Pro camera system',
        'Battery': 'Up to 29 hours video playback',
        'Connectivity': 'USB-C, 5G, Wi-Fi 6E',
        'Materials': 'Titanium frame, Ceramic Shield front'
      },
      variants: [
        { id: 1, name: '128GB', price: 1199.99, available: true },
        { id: 2, name: '256GB', price: 1299.99, available: true },
        { id: 3, name: '512GB', price: 1499.99, available: true },
        { id: 4, name: '1TB', price: 1699.99, available: false }
      ],
      colors: [
        { id: 1, name: 'Natural Titanium', hex: '#8E8E93', available: true },
        { id: 2, name: 'Blue Titanium', hex: '#007AFF', available: true },
        { id: 3, name: 'White Titanium', hex: '#F2F2F7', available: true },
        { id: 4, name: 'Black Titanium', hex: '#1C1C1E', available: true }
      ],
      shipping: {
        free: true,
        estimatedDays: '2-3',
        express: {
          available: true,
          price: 19.99,
          estimatedDays: '1'
        }
      },
      warranty: '1 Year Limited Warranty',
      returnPolicy: '14-day return policy'
    };

    setProduct(mockProduct);
    setSelectedVariant(mockProduct.variants[1]);
    setLoading(false);
  }, [id]);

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
            className={`h-4 w-4 ${
              star <= Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  const handleAddToCart = () => {
    if (!product.inStock) {
      toast.error('Product is out of stock');
      return;
    }
    
    toast.success(`Added ${quantity} ${product.name} to cart`);
  };

  const handleWishlistToggle = () => {
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `Check out this ${product.name} from ${product.brand}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    }
  };

  const tabs = [
    { key: 'description', label: 'Description' },
    { key: 'specifications', label: 'Specs' },
    { key: 'reviews', label: `Reviews (${product?.reviewCount || 0})` },
    { key: 'shipping', label: 'Shipping' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h1>
          <p className="text-gray-600 mb-4">The product you're looking for doesn't exist.</p>
          <Link
            to="/shop"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-white ${isMobile ? 'pb-20' : ''}`}>
      {/* Mobile Header */}
      {isMobile && (
        <div className="sticky top-0 bg-white border-b border-gray-200 z-20">
          <div className="flex items-center justify-between px-4 py-3">
            <button 
              onClick={() => window.history.back()}
              className="p-2 -ml-2 text-gray-600"
            >
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900 truncate px-4">
              {product.name}
            </h1>
            <button 
              onClick={handleShare}
              className="p-2 -mr-2 text-gray-600"
            >
              <ShareIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      )}

      {/* Image Gallery */}
      <div className="relative">
        <div 
          className={`${isMobile ? 'aspect-square' : 'aspect-[4/3]'} bg-gray-100 overflow-hidden`}
          {...(isMobile ? touchEvents : {})}
          onClick={() => isMobile && setShowImageViewer(true)}
        >
          <img
            src={product.images[selectedImage]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          
          {/* Discount Badge */}
          {product.discount > 0 && (
            <div className="absolute top-4 left-4">
              <span className="bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                -{product.discount}% OFF
              </span>
            </div>
          )}

          {/* Navigation Arrows - Desktop */}
          {!isMobile && product.images.length > 1 && (
            <>
              <button
                onClick={() => setSelectedImage(Math.max(0, selectedImage - 1))}
                disabled={selectedImage === 0}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg disabled:opacity-50"
              >
                <ChevronLeftIcon className="h-6 w-6" />
              </button>
              <button
                onClick={() => setSelectedImage(Math.min(product.images.length - 1, selectedImage + 1))}
                disabled={selectedImage === product.images.length - 1}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg disabled:opacity-50"
              >
                <ChevronRightIcon className="h-6 w-6" />
              </button>
            </>
          )}
        </div>

        {/* Image Indicators */}
        {product.images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {product.images.map((_, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  selectedImage === index ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}

        {/* Image Thumbnails - Desktop */}
        {!isMobile && product.images.length > 1 && (
          <div className="flex space-x-2 p-4 overflow-x-auto">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 ${
                  selectedImage === index ? 'border-blue-500' : 'border-transparent'
                }`}
              >
                <img
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className={`${isMobile ? 'p-4' : 'p-6'}`}>
        {/* Brand and Title */}
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-1">{product.brand}</p>
          <h1 className={`font-bold text-gray-900 ${isMobile ? 'text-xl' : 'text-2xl'}`}>
            {product.name}
          </h1>
        </div>

        {/* Rating and Reviews */}
        <div className="flex items-center space-x-3 mb-4">
          {renderStars(product.rating)}
          <span className="text-sm text-gray-600">
            {product.rating} ({product.reviewCount} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-3 mb-6">
          <span className={`font-bold text-gray-900 ${isMobile ? 'text-2xl' : 'text-3xl'}`}>
            {formatPrice(selectedVariant?.price || product.price)}
          </span>
          {product.originalPrice > product.price && (
            <span className={`text-gray-500 line-through ${isMobile ? 'text-lg' : 'text-xl'}`}>
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Variants */}
        {product.variants && (
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-900 mb-3">Storage</p>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => setSelectedVariant(variant)}
                  disabled={!variant.available}
                  className={`px-4 py-2 border rounded-lg text-sm font-medium transition-colors ${
                    selectedVariant?.id === variant.id
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : variant.available
                      ? 'border-gray-300 text-gray-700 hover:border-gray-400'
                      : 'border-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {variant.name}
                  {!variant.available && (
                    <span className="block text-xs">Out of stock</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Colors */}
        {product.colors && (
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-900 mb-3">Color</p>
            <div className="flex space-x-3">
              {product.colors.map((color) => (
                <button
                  key={color.id}
                  disabled={!color.available}
                  className={`w-10 h-10 rounded-full border-2 border-gray-300 ${
                    !color.available ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
          </div>
        )}

        {/* Stock Status */}
        <div className="mb-6">
          <div className="flex items-center space-x-2">
            {product.inStock ? (
              <>
                <CheckCircleIcon className="h-5 w-5 text-green-500" />
                <span className="text-sm text-green-700">
                  In Stock {product.stockCount && `(${product.stockCount} left)`}
                </span>
              </>
            ) : (
              <>
                <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />
                <span className="text-sm text-red-700">Out of Stock</span>
              </>
            )}
          </div>
        </div>

        {/* Quantity and Actions */}
        <div className="mb-6">
          {/* Quantity Selector */}
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-sm font-medium text-gray-900">Quantity:</span>
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-2 text-gray-600 hover:text-gray-900"
              >
                <MinusIcon className="h-4 w-4" />
              </button>
              <span className="px-4 py-2 text-center min-w-[60px]">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="p-2 text-gray-600 hover:text-gray-900"
              >
                <PlusIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className={`flex space-x-3 ${isMobile ? 'flex-col space-x-0 space-y-3' : ''}`}>
            <TouchButton
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`${isMobile ? 'w-full' : 'flex-1'}`}
            >
              <ShoppingCartIcon className="h-5 w-5 mr-2" />
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </TouchButton>
            
            <TouchButton
              variant="outline"
              onClick={handleWishlistToggle}
              className={isMobile ? 'w-full' : ''}
            >
              {isWishlisted ? (
                <HeartSolidIcon className="h-5 w-5 mr-2 text-red-500" />
              ) : (
                <HeartIcon className="h-5 w-5 mr-2" />
              )}
              {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </TouchButton>

            {!isMobile && (
              <TouchButton
                variant="outline"
                onClick={handleShare}
              >
                <ShareIcon className="h-5 w-5" />
              </TouchButton>
            )}
          </div>
        </div>

        {/* Quick Info */}
        <div className="border-t border-gray-200 pt-6 mb-6">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <TruckIcon className="h-5 w-5 text-green-600" />
              <span className="text-sm text-gray-700">
                {product.shipping.free ? 'Free shipping' : `Shipping from ${formatPrice(product.shipping.price)}`}
                {' '}• Delivery in {product.shipping.estimatedDays} days
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <ShieldCheckIcon className="h-5 w-5 text-blue-600" />
              <span className="text-sm text-gray-700">{product.warranty}</span>
            </div>
            <div className="flex items-center space-x-3">
              <ClockIcon className="h-5 w-5 text-purple-600" />
              <span className="text-sm text-gray-700">{product.returnPolicy}</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-t border-gray-200 pt-6">
          {/* Tab Navigation */}
          <div className={`flex ${isMobile ? 'overflow-x-auto' : 'space-x-8'} border-b border-gray-200 mb-6`}>
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`${
                  isMobile ? 'flex-shrink-0 px-4' : 'px-1'
                } py-4 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.key
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-[200px]">
            {activeTab === 'description' && (
              <div>
                <p className="text-gray-700 mb-4">{product.description}</p>
                <h3 className="font-semibold text-gray-900 mb-3">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <CheckCircleIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="space-y-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-3 border-b border-gray-100">
                    <span className="font-medium text-gray-900">{key}</span>
                    <span className="text-gray-700">{value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <ProductReviews productId={product.id} />
            )}

            {activeTab === 'shipping' && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Standard Delivery</h3>
                  <p className="text-gray-700">
                    {product.shipping.free ? 'Free shipping' : `${formatPrice(product.shipping.price)} shipping`}
                    {' '}• Estimated delivery in {product.shipping.estimatedDays} business days
                  </p>
                </div>
                
                {product.shipping.express.available && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Express Delivery</h3>
                    <p className="text-gray-700">
                      {formatPrice(product.shipping.express.price)} • Next business day delivery
                    </p>
                  </div>
                )}

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Return Policy</h3>
                  <p className="text-gray-700">{product.returnPolicy}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className={`border-t border-gray-200 ${isMobile ? 'p-4' : 'p-6'}`}>
        <ProductRecommendations 
          currentProductId={product.id}
          category={product.category}
          maxItems={isMobile ? 4 : 8}
          layout={isMobile ? 'carousel' : 'grid'}
        />
      </div>

      {/* Mobile Sticky Actions */}
      {isMobile && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 safe-area-bottom">
          <div className="flex space-x-3">
            <TouchButton
              variant="outline"
              onClick={handleWishlistToggle}
              className="w-12 flex-shrink-0 aspect-square"
            >
              {isWishlisted ? (
                <HeartSolidIcon className="h-6 w-6 text-red-500" />
              ) : (
                <HeartIcon className="h-6 w-6" />
              )}
            </TouchButton>
            <TouchButton
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1"
            >
              Add to Cart • {formatPrice(selectedVariant?.price || product.price)}
            </TouchButton>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileProductDetail;