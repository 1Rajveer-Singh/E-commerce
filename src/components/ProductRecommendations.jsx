import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  StarIcon,
  HeartIcon,
  ShoppingCartIcon,
  EyeIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SparklesIcon,
  ClockIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon, StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';

const ProductRecommendations = ({ 
  userId, 
  currentProductId, 
  category,
  showTitle = true,
  maxItems = 8,
  layout = 'grid' // grid, carousel
}) => {
  const [recommendations, setRecommendations] = useState({
    personal: [],
    trending: [],
    similar: [],
    recentlyViewed: []
  });
  const [activeTab, setActiveTab] = useState('personal');
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  const tabs = [
    {
      key: 'personal',
      label: 'Recommended for You',
      icon: SparklesIcon,
      description: 'Based on your browsing and purchase history'
    },
    {
      key: 'trending',
      label: 'Trending Now',
      icon: StarIcon,
      description: 'Popular products right now'
    },
    {
      key: 'similar',
      label: 'Similar Products',
      icon: UserGroupIcon,
      description: 'Products similar to what you\'re viewing'
    },
    {
      key: 'recentlyViewed',
      label: 'Recently Viewed',
      icon: ClockIcon,
      description: 'Products you\'ve looked at recently'
    }
  ];

  useEffect(() => {
    fetchRecommendations();
  }, [userId, currentProductId, category]);

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockProducts = [
        {
          id: 'rec_001',
          name: 'iPhone 15 Pro',
          brand: 'Apple',
          price: 999.99,
          originalPrice: 1099.99,
          image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
          rating: 4.8,
          reviewCount: 1247,
          inStock: true,
          isWishlisted: false,
          discount: 9,
          category: 'smartphones',
          tags: ['popular', 'new', 'featured'],
          recommendationScore: 0.95,
          reasonCode: 'frequently_bought_together'
        },
        {
          id: 'rec_002',
          name: 'Samsung Galaxy S24 Ultra',
          brand: 'Samsung',
          price: 1199.99,
          originalPrice: 1299.99,
          image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
          rating: 4.7,
          reviewCount: 892,
          inStock: true,
          isWishlisted: true,
          discount: 8,
          category: 'smartphones',
          tags: ['trending', 'featured'],
          recommendationScore: 0.91,
          reasonCode: 'similar_users_bought'
        },
        {
          id: 'rec_003',
          name: 'MacBook Pro 16"',
          brand: 'Apple',
          price: 2499.99,
          originalPrice: 2499.99,
          image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400',
          rating: 4.9,
          reviewCount: 634,
          inStock: true,
          isWishlisted: false,
          discount: 0,
          category: 'laptops',
          tags: ['premium', 'professional'],
          recommendationScore: 0.88,
          reasonCode: 'browsing_history'
        },
        {
          id: 'rec_004',
          name: 'iPad Pro 12.9"',
          brand: 'Apple',
          price: 899.99,
          originalPrice: 1099.99,
          image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
          rating: 4.6,
          reviewCount: 423,
          inStock: true,
          isWishlisted: false,
          discount: 18,
          category: 'tablets',
          tags: ['sale', 'creative'],
          recommendationScore: 0.85,
          reasonCode: 'complementary_product'
        },
        {
          id: 'rec_005',
          name: 'AirPods Pro (2nd Gen)',
          brand: 'Apple',
          price: 199.99,
          originalPrice: 249.99,
          image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400',
          rating: 4.5,
          reviewCount: 1156,
          inStock: true,
          isWishlisted: true,
          discount: 20,
          category: 'accessories',
          tags: ['bestseller', 'wireless'],
          recommendationScore: 0.92,
          reasonCode: 'frequently_bought_together'
        },
        {
          id: 'rec_006',
          name: 'Apple Watch Series 9',
          brand: 'Apple',
          price: 399.99,
          originalPrice: 399.99,
          image: 'https://images.unsplash.com/photo-1434493907317-a46b5bbe7834?w=400',
          rating: 4.4,
          reviewCount: 789,
          inStock: false,
          isWishlisted: false,
          discount: 0,
          category: 'wearables',
          tags: ['fitness', 'health'],
          recommendationScore: 0.80,
          reasonCode: 'brand_affinity'
        },
        {
          id: 'rec_007',
          name: 'Sony WH-1000XM5',
          brand: 'Sony',
          price: 299.99,
          originalPrice: 399.99,
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
          rating: 4.6,
          reviewCount: 542,
          inStock: true,
          isWishlisted: false,
          discount: 25,
          category: 'accessories',
          tags: ['premium', 'noise-cancelling'],
          recommendationScore: 0.83,
          reasonCode: 'category_preference'
        },
        {
          id: 'rec_008',
          name: 'Dell XPS 13',
          brand: 'Dell',
          price: 1299.99,
          originalPrice: 1499.99,
          image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
          rating: 4.3,
          reviewCount: 387,
          inStock: true,
          isWishlisted: false,
          discount: 13,
          category: 'laptops',
          tags: ['ultrabook', 'portable'],
          recommendationScore: 0.78,
          reasonCode: 'price_range_preference'
        }
      ];

      // Simulate different recommendation algorithms
      const personalRecs = mockProducts
        .filter(p => p.recommendationScore > 0.8)
        .sort((a, b) => b.recommendationScore - a.recommendationScore)
        .slice(0, maxItems);

      const trendingRecs = mockProducts
        .filter(p => p.tags.includes('trending') || p.tags.includes('popular') || p.tags.includes('bestseller'))
        .sort((a, b) => b.reviewCount - a.reviewCount)
        .slice(0, maxItems);

      const similarRecs = mockProducts
        .filter(p => p.category === category || p.brand === 'Apple') // Simulate similarity
        .sort((a, b) => b.rating - a.rating)
        .slice(0, maxItems);

      const recentlyViewedRecs = mockProducts
        .sort(() => Math.random() - 0.5) // Simulate recent viewing order
        .slice(0, Math.min(4, maxItems));

      setRecommendations({
        personal: personalRecs,
        trending: trendingRecs,
        similar: similarRecs,
        recentlyViewed: recentlyViewedRecs
      });
    } catch (error) {
      console.error('Failed to load recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleWishlistToggle = async (productId) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      setRecommendations(prev => ({
        ...prev,
        [activeTab]: prev[activeTab].map(product =>
          product.id === productId
            ? { ...product, isWishlisted: !product.isWishlisted }
            : product
        )
      }));
      
      toast.success('Wishlist updated');
    } catch (error) {
      toast.error('Failed to update wishlist');
    }
  };

  const handleAddToCart = async (product) => {
    if (!product.inStock) {
      toast.error('Product is out of stock');
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 300));
      toast.success('Added to cart');
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  };

  const getReasonText = (reasonCode) => {
    const reasons = {
      'frequently_bought_together': 'Frequently bought together',
      'similar_users_bought': 'Customers like you also bought',
      'browsing_history': 'Based on your browsing history',
      'complementary_product': 'Complements your interests',
      'brand_affinity': 'From brands you like',
      'category_preference': 'In categories you shop',
      'price_range_preference': 'In your price range'
    };
    return reasons[reasonCode] || 'Recommended for you';
  };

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

  const currentProducts = recommendations[activeTab] || [];
  const itemsPerView = layout === 'carousel' ? 4 : maxItems;

  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev + itemsPerView >= currentProducts.length ? 0 : prev + itemsPerView
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? Math.max(0, currentProducts.length - itemsPerView) : prev - itemsPerView
    );
  };

  const visibleProducts = layout === 'carousel' 
    ? currentProducts.slice(currentIndex, currentIndex + itemsPerView)
    : currentProducts;

  if (loading) {
    return (
      <div className="space-y-4">
        {showTitle && <div className="h-8 bg-gray-200 rounded w-64 animate-pulse"></div>}
        <div className={`grid ${layout === 'carousel' ? 'grid-cols-4' : 'grid-cols-2 md:grid-cols-4'} gap-4`}>
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-gray-200 rounded-lg h-80 animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  if (currentProducts.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6">
      {showTitle && (
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Recommended for You</h2>
          {layout !== 'carousel' && (
            <Link 
              to="/recommendations"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              View All
            </Link>
          )}
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => {
                  setActiveTab(tab.key);
                  setCurrentIndex(0);
                }}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === tab.key
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{tab.label}</span>
                <span className="bg-gray-100 text-gray-900 text-xs px-2 py-1 rounded-full">
                  {recommendations[tab.key]?.length || 0}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Active Tab Description */}
      <p className="text-gray-600 text-sm">
        {tabs.find(tab => tab.key === activeTab)?.description}
      </p>

      {/* Products Container */}
      <div className="relative">
        {layout === 'carousel' && currentProducts.length > itemsPerView && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
              disabled={currentIndex === 0}
            >
              <ChevronLeftIcon className="h-6 w-6 text-gray-600" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
              disabled={currentIndex + itemsPerView >= currentProducts.length}
            >
              <ChevronRightIcon className="h-6 w-6 text-gray-600" />
            </button>
          </>
        )}

        <div className={`grid gap-6 ${
          layout === 'carousel' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
        }`}>
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200"
            >
              {/* Product Image */}
              <div className="relative aspect-square bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Discount Badge */}
                {product.discount > 0 && (
                  <div className="absolute top-2 left-2">
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                      -{product.discount}%
                    </span>
                  </div>
                )}

                {/* Tags */}
                {product.tags.length > 0 && (
                  <div className="absolute top-2 right-2">
                    {product.tags.slice(0, 1).map(tag => (
                      <span
                        key={tag}
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          tag === 'new' ? 'bg-green-100 text-green-800' :
                          tag === 'popular' ? 'bg-blue-100 text-blue-800' :
                          tag === 'sale' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Quick Actions */}
                <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center opacity-0 hover:opacity-100">
                  <div className="flex items-center space-x-2">
                    <Link
                      to={`/product/${product.id}`}
                      className="bg-white text-gray-800 p-2 rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <EyeIcon className="h-5 w-5" />
                    </Link>
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.inStock}
                      className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                    >
                      <ShoppingCartIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleWishlistToggle(product.id)}
                      className="bg-white text-gray-800 p-2 rounded-full hover:bg-gray-100 transition-colors"
                    >
                      {product.isWishlisted ? (
                        <HeartSolidIcon className="h-5 w-5 text-red-500" />
                      ) : (
                        <HeartIcon className="h-5 w-5" />
                      )}
                    </button>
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
              <div className="p-4">
                {/* Recommendation Reason */}
                <p className="text-xs text-blue-600 mb-2">
                  {getReasonText(product.reasonCode)}
                </p>

                <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                  {product.name}
                </h3>
                
                <p className="text-sm text-gray-600 mb-2">{product.brand}</p>

                {/* Rating */}
                <div className="flex items-center space-x-2 mb-2">
                  {renderStars(product.rating)}
                  <span className="text-sm text-gray-600">
                    {product.rating} ({product.reviewCount})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center space-x-2 mb-3">
                  <span className="font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-gray-500 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={!product.inStock}
                    className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-sm font-medium"
                  >
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                  <button
                    onClick={() => handleWishlistToggle(product.id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    {product.isWishlisted ? (
                      <HeartSolidIcon className="h-5 w-5 text-red-500" />
                    ) : (
                      <HeartIcon className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Indicators */}
        {layout === 'carousel' && currentProducts.length > itemsPerView && (
          <div className="flex justify-center space-x-2 mt-6">
            {Array.from({ length: Math.ceil(currentProducts.length / itemsPerView) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index * itemsPerView)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  Math.floor(currentIndex / itemsPerView) === index
                    ? 'bg-blue-600'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductRecommendations;