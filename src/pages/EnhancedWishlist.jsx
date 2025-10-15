import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  HeartIcon,
  ShoppingCartIcon,
  EyeIcon,
  ShareIcon,
  TrashIcon,
  AdjustmentsHorizontalIcon,
  Squares2X2Icon,
  Bars3Icon,
  FunnelIcon,
  MagnifyingGlassIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';
import { 
  useResponsive, 
  TouchButton, 
  ResponsiveModal, 
  getResponsiveGrid,
  getResponsiveSpacing 
} from '../utils/responsive';

const WishlistPage = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // grid, list
  const [sortBy, setSortBy] = useState('dateAdded');
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [showFilters, setShowFilters] = useState(false);
  
  // Responsive hook
  const { isMobile, isTablet, breakpoint } = useResponsive();

  const sortOptions = [
    { value: 'dateAdded', label: 'Date Added' },
    { value: 'priceLowToHigh', label: 'Price: Low to High' },
    { value: 'priceHighToLow', label: 'Price: High to Low' },
    { value: 'name', label: 'Name A-Z' },
    { value: 'popularity', label: 'Popularity' }
  ];

  const categories = [
    { value: 'all', label: 'All Items' },
    { value: 'smartphones', label: 'Smartphones' },
    { value: 'laptops', label: 'Laptops' },
    { value: 'tablets', label: 'Tablets' },
    { value: 'accessories', label: 'Accessories' },
    { value: 'wearables', label: 'Wearables' }
  ];

  useEffect(() => {
    fetchWishlistItems();
  }, []);

  const fetchWishlistItems = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockWishlistItems = [
        {
          id: 'wish_001',
          productId: 'prod_001',
          name: 'iPhone 15 Pro Max',
          brand: 'Apple',
          category: 'smartphones',
          price: 1199.99,
          originalPrice: 1299.99,
          image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
          inStock: true,
          rating: 4.8,
          reviewCount: 1247,
          dateAdded: '2024-01-10T10:00:00Z',
          priceDropAlert: true,
          priceHistory: [
            { date: '2024-01-01', price: 1299.99 },
            { date: '2024-01-05', price: 1249.99 },
            { date: '2024-01-10', price: 1199.99 }
          ],
          availability: 'In Stock',
          estimatedDelivery: '2-3 days'
        },
        {
          id: 'wish_002',
          productId: 'prod_002',
          name: 'MacBook Pro 16"',
          brand: 'Apple',
          category: 'laptops',
          price: 2499.99,
          originalPrice: 2499.99,
          image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400',
          inStock: true,
          rating: 4.9,
          reviewCount: 892,
          dateAdded: '2024-01-08T15:30:00Z',
          priceDropAlert: false,
          availability: 'In Stock',
          estimatedDelivery: '3-5 days'
        },
        {
          id: 'wish_003',
          productId: 'prod_003',
          name: 'Samsung Galaxy S24 Ultra',
          brand: 'Samsung',
          category: 'smartphones',
          price: 1199.99,
          originalPrice: 1199.99,
          image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
          inStock: false,
          rating: 4.7,
          reviewCount: 634,
          dateAdded: '2024-01-05T09:15:00Z',
          priceDropAlert: false,
          availability: 'Out of Stock',
          estimatedDelivery: 'Notify when available'
        },
        {
          id: 'wish_004',
          productId: 'prod_004',
          name: 'iPad Pro 12.9"',
          brand: 'Apple',
          category: 'tablets',
          price: 899.99,
          originalPrice: 1099.99,
          image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
          inStock: true,
          rating: 4.6,
          reviewCount: 423,
          dateAdded: '2024-01-03T14:20:00Z',
          priceDropAlert: true,
          priceHistory: [
            { date: '2024-01-01', price: 1099.99 },
            { date: '2024-01-03', price: 899.99 }
          ],
          availability: 'In Stock',
          estimatedDelivery: '1-2 days'
        },
        {
          id: 'wish_005',
          productId: 'prod_005',
          name: 'AirPods Pro (2nd Gen)',
          brand: 'Apple',
          category: 'accessories',
          price: 199.99,
          originalPrice: 249.99,
          image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400',
          inStock: true,
          rating: 4.5,
          reviewCount: 1156,
          dateAdded: '2024-01-01T12:00:00Z',
          priceDropAlert: true,
          availability: 'In Stock',
          estimatedDelivery: '1-2 days'
        },
        {
          id: 'wish_006',
          productId: 'prod_006',
          name: 'Apple Watch Series 9',
          brand: 'Apple',
          category: 'wearables',
          price: 399.99,
          originalPrice: 399.99,
          image: 'https://images.unsplash.com/photo-1434493907317-a46b5bbe7834?w=400',
          inStock: true,
          rating: 4.4,
          reviewCount: 789,
          dateAdded: '2023-12-28T16:45:00Z',
          priceDropAlert: false,
          availability: 'In Stock',
          estimatedDelivery: '2-3 days'
        }
      ];

      setWishlistItems(mockWishlistItems);
    } catch (error) {
      toast.error('Failed to load wishlist items');
    } finally {
      setLoading(false);
    }
  };

  const filteredAndSortedItems = React.useMemo(() => {
    let filtered = wishlistItems;

    // Filter by category
    if (filterCategory !== 'all') {
      filtered = filtered.filter(item => item.category === filterCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.brand.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort items
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'priceLowToHigh':
          return a.price - b.price;
        case 'priceHighToLow':
          return b.price - a.price;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'popularity':
          return b.reviewCount - a.reviewCount;
        case 'dateAdded':
        default:
          return new Date(b.dateAdded) - new Date(a.dateAdded);
      }
    });

    return filtered;
  }, [wishlistItems, filterCategory, searchQuery, sortBy]);

  const handleRemoveFromWishlist = async (itemId) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setWishlistItems(prev => prev.filter(item => item.id !== itemId));
      setSelectedItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(itemId);
        return newSet;
      });
      
      toast.success('Item removed from wishlist');
    } catch (error) {
      toast.error('Failed to remove item from wishlist');
    }
  };

  const handleAddToCart = async (item) => {
    if (!item.inStock) {
      toast.error('Item is out of stock');
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      toast.success('Item added to cart');
    } catch (error) {
      toast.error('Failed to add item to cart');
    }
  };

  const handleSelectItem = (itemId) => {
    setSelectedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const handleSelectAll = () => {
    if (selectedItems.size === filteredAndSortedItems.length) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(filteredAndSortedItems.map(item => item.id)));
    }
  };

  const handleBulkRemove = async () => {
    if (selectedItems.size === 0) {
      toast.error('No items selected');
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setWishlistItems(prev => prev.filter(item => !selectedItems.has(item.id)));
      setSelectedItems(new Set());
      
      toast.success(`${selectedItems.size} items removed from wishlist`);
    } catch (error) {
      toast.error('Failed to remove items from wishlist');
    }
  };

  const handleBulkAddToCart = async () => {
    const selectedWishlistItems = wishlistItems.filter(item => selectedItems.has(item.id));
    const inStockItems = selectedWishlistItems.filter(item => item.inStock);
    
    if (inStockItems.length === 0) {
      toast.error('No in-stock items selected');
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success(`${inStockItems.length} items added to cart`);
      setSelectedItems(new Set());
    } catch (error) {
      toast.error('Failed to add items to cart');
    }
  };

  const handleShareWishlist = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'My Wishlist',
          text: 'Check out my wishlist!',
          url: window.location.href
        });
      } else {
        // Fallback - copy to clipboard
        await navigator.clipboard.writeText(window.location.href);
        toast.success('Wishlist link copied to clipboard');
      }
    } catch (error) {
      toast.error('Failed to share wishlist');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <HeartSolidIcon className="h-8 w-8 text-red-500 mr-3" />
              My Wishlist
            </h1>
            <p className="text-gray-600 mt-1">
              {filteredAndSortedItems.length} {filteredAndSortedItems.length === 1 ? 'item' : 'items'}
              {searchQuery && ` matching "${searchQuery}"`}
            </p>
          </div>
          
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <button
              onClick={handleShareWishlist}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
            >
              <ShareIcon className="h-5 w-5" />
              <span>Share</span>
            </button>
            
            {selectedItems.size > 0 && (
              <>
                <button
                  onClick={handleBulkAddToCart}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
                >
                  <ShoppingCartIcon className="h-5 w-5" />
                  <span>Add Selected to Cart</span>
                </button>
                
                <button
                  onClick={handleBulkRemove}
                  className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors duration-200"
                >
                  <TrashIcon className="h-5 w-5" />
                  <span>Remove Selected</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0 lg:space-x-6">
            {/* Search */}
            <div className="flex-1 w-full lg:max-w-md">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search wishlist items..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    <XMarkIcon className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  </button>
                )}
              </div>
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200 lg:hidden"
              >
                <FunnelIcon className="h-5 w-5" />
                <span>Filters</span>
              </button>

              <div className={`flex items-center space-x-4 ${showFilters ? 'flex' : 'hidden lg:flex'}`}>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      Sort by {option.label}
                    </option>
                  ))}
                </select>

                <div className="flex items-center border border-gray-300 rounded-md">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    <Squares2X2Icon className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    <Bars3Icon className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bulk Actions */}
        {wishlistItems.length > 0 && (
          <div className="flex items-center justify-between mb-6">
            <label className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={selectedItems.size === filteredAndSortedItems.length && filteredAndSortedItems.length > 0}
                onChange={handleSelectAll}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <span className="text-sm text-gray-700">
                Select All ({filteredAndSortedItems.length})
              </span>
            </label>
            
            {selectedItems.size > 0 && (
              <span className="text-sm text-gray-600">
                {selectedItems.size} item{selectedItems.size !== 1 ? 's' : ''} selected
              </span>
            )}
          </div>
        )}

        {/* Wishlist Items */}
        {filteredAndSortedItems.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm">
            <HeartIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              {searchQuery ? 'No items found' : 'Your wishlist is empty'}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchQuery 
                ? 'Try adjusting your search or filters'
                : 'Start adding items you love to your wishlist'
              }
            </p>
            {!searchQuery && (
              <Link
                to="/shop"
                className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200"
              >
                Start Shopping
              </Link>
            )}
          </div>
        ) : (
          <div className={viewMode === 'grid' 
            ? `grid gap-4 ${getResponsiveGrid(breakpoint, {
                mobile: 'grid-cols-1',
                sm: 'grid-cols-2', 
                md: 'grid-cols-2',
                lg: 'grid-cols-3',
                xl: 'grid-cols-4'
              })}`
            : 'space-y-4'
          }>
            {filteredAndSortedItems.map((item) => (
              <div
                key={item.id}
                className={`bg-white rounded-lg shadow-sm overflow-hidden transition-all duration-200 hover:shadow-md ${
                  viewMode === 'list' ? 'flex' : ''
                }`}
              >
                {/* Item Selection */}
                <div className="absolute top-3 left-3 z-10">
                  <input
                    type="checkbox"
                    checked={selectedItems.has(item.id)}
                    onChange={() => handleSelectItem(item.id)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </div>

                {/* Price Drop Alert */}
                {item.priceDropAlert && (
                  <div className="absolute top-3 right-3 z-10">
                    <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                      Price Drop!
                    </span>
                  </div>
                )}

                {/* Product Image */}
                <div className={`relative ${viewMode === 'list' ? 'w-48 h-48' : 'h-64'} bg-gray-100`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Quick Actions */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all duration-200 flex items-center justify-center opacity-0 hover:opacity-100">
                    <div className="flex items-center space-x-2">
                      <Link
                        to={`/product/${item.productId}`}
                        className="bg-white text-gray-800 p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
                      >
                        <EyeIcon className="h-5 w-5" />
                      </Link>
                      <button
                        onClick={() => handleAddToCart(item)}
                        disabled={!item.inStock}
                        className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
                      >
                        <ShoppingCartIcon className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleRemoveFromWishlist(item.id)}
                        className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors duration-200"
                      >
                        <TrashIcon className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  {/* Out of Stock Overlay */}
                  {!item.inStock && (
                    <div className="absolute inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center">
                      <span className="bg-white text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>

                {/* Product Details */}
                <div className="p-4 flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                      {item.name}
                    </h3>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-2">{item.brand}</p>
                  
                  {/* Rating */}
                  <div className="flex items-center space-x-1 mb-3">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(item.rating) ? 'text-yellow-400' : 'text-gray-300'
                          }`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      {item.rating} ({item.reviewCount})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl font-bold text-gray-900">
                        {formatPrice(item.price)}
                      </span>
                      {item.originalPrice > item.price && (
                        <span className="text-sm text-gray-500 line-through">
                          {formatPrice(item.originalPrice)}
                        </span>
                      )}
                    </div>
                    {item.originalPrice > item.price && (
                      <span className="text-sm text-green-600 font-medium">
                        Save {formatPrice(item.originalPrice - item.price)}
                      </span>
                    )}
                  </div>

                  {/* Availability */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-sm font-medium ${
                      item.inStock ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {item.availability}
                    </span>
                    <span className="text-sm text-gray-600">
                      {item.estimatedDelivery}
                    </span>
                  </div>

                  {/* Date Added */}
                  <p className="text-xs text-gray-500 mb-4">
                    Added {formatDate(item.dateAdded)}
                  </p>

                  {/* Actions */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleAddToCart(item)}
                      disabled={!item.inStock}
                      className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 text-sm font-medium"
                    >
                      {item.inStock ? 'Add to Cart' : 'Notify Me'}
                    </button>
                    <button
                      onClick={() => handleRemoveFromWishlist(item.id)}
                      className="p-2 text-gray-400 hover:text-red-600 transition-colors duration-200"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;