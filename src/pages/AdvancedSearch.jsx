import React, { useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon,
  XMarkIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  StarIcon,
  FunnelIcon,
  ViewColumnsIcon,
  Squares2X2Icon,
  ListBulletIcon,
  HeartIcon,
  ShoppingCartIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon, StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';
import { 
  useResponsive, 
  TouchButton, 
  ResponsiveModal,
  getResponsiveGrid 
} from '../utils/responsive';
import MobileProductCard from '../components/MobileProductCard';

const AdvancedSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // grid, list
  const [sortBy, setSortBy] = useState('relevance');
  const [sortOrder, setSortOrder] = useState('desc');
  
  // Responsive hook
  const { isMobile, isTablet, breakpoint } = useResponsive();

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    brand: searchParams.getAll('brand') || [],
    priceMin: searchParams.get('priceMin') || '',
    priceMax: searchParams.get('priceMax') || '',
    rating: searchParams.get('rating') || '',
    inStock: searchParams.get('inStock') === 'true',
    onSale: searchParams.get('onSale') === 'true',
    freeShipping: searchParams.get('freeShipping') === 'true',
    tags: searchParams.getAll('tags') || []
  });

  const categories = [
    'All Categories',
    'Smartphones',
    'Laptops',
    'Tablets',
    'Accessories',
    'Wearables',
    'Audio',
    'Gaming',
    'Home & Garden',
    'Fashion',
    'Sports',
    'Books'
  ];

  const brands = [
    'Apple', 'Samsung', 'Google', 'Microsoft', 'Dell', 'HP', 'Lenovo',
    'Sony', 'Bose', 'JBL', 'Canon', 'Nikon', 'Nike', 'Adidas'
  ];

  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'price', label: 'Price' },
    { value: 'rating', label: 'Customer Rating' },
    { value: 'reviews', label: 'Number of Reviews' },
    { value: 'newest', label: 'Newest First' },
    { value: 'name', label: 'Name' },
    { value: 'discount', label: 'Discount' }
  ];

  const priceRanges = [
    { min: 0, max: 50, label: 'Under $50' },
    { min: 50, max: 100, label: '$50 - $100' },
    { min: 100, max: 250, label: '$100 - $250' },
    { min: 250, max: 500, label: '$250 - $500' },
    { min: 500, max: 1000, label: '$500 - $1,000' },
    { min: 1000, max: 9999999, label: 'Over $1,000' }
  ];

  const ratingOptions = [
    { value: '4', label: '4 Stars & Up' },
    { value: '3', label: '3 Stars & Up' },
    { value: '2', label: '2 Stars & Up' },
    { value: '1', label: '1 Star & Up' }
  ];

  // Mock products data
  const mockProducts = [
    {
      id: 'prod_001',
      name: 'iPhone 15 Pro Max 256GB',
      brand: 'Apple',
      category: 'Smartphones',
      price: 1199.99,
      originalPrice: 1299.99,
      image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
      rating: 4.8,
      reviewCount: 1247,
      inStock: true,
      isWishlisted: false,
      discount: 8,
      tags: ['new', 'popular', 'featured'],
      freeShipping: true,
      description: 'Latest iPhone with Pro camera system and A17 Pro chip',
      specifications: {
        storage: '256GB',
        display: '6.7-inch Super Retina XDR',
        camera: 'Pro camera system',
        processor: 'A17 Pro chip'
      }
    },
    {
      id: 'prod_002',
      name: 'MacBook Pro 16" M3 Pro',
      brand: 'Apple',
      category: 'Laptops',
      price: 2499.99,
      originalPrice: 2499.99,
      image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400',
      rating: 4.9,
      reviewCount: 634,
      inStock: true,
      isWishlisted: false,
      discount: 0,
      tags: ['premium', 'professional'],
      freeShipping: true,
      description: 'Powerful laptop for professional workflows',
      specifications: {
        processor: 'M3 Pro chip',
        memory: '18GB unified memory',
        storage: '512GB SSD',
        display: '16.2-inch Liquid Retina XDR'
      }
    },
    {
      id: 'prod_003',
      name: 'Samsung Galaxy S24 Ultra',
      brand: 'Samsung',
      category: 'Smartphones',
      price: 1299.99,
      originalPrice: 1399.99,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
      rating: 4.7,
      reviewCount: 892,
      inStock: true,
      isWishlisted: true,
      discount: 7,
      tags: ['trending', 'flagship'],
      freeShipping: true,
      description: 'Ultimate smartphone with S Pen and advanced AI features',
      specifications: {
        storage: '256GB',
        display: '6.8-inch Dynamic AMOLED 2X',
        camera: '200MP main camera',
        processor: 'Snapdragon 8 Gen 3'
      }
    },
    {
      id: 'prod_004',
      name: 'Sony WH-1000XM5 Headphones',
      brand: 'Sony',
      category: 'Audio',
      price: 299.99,
      originalPrice: 399.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      rating: 4.6,
      reviewCount: 542,
      inStock: true,
      isWishlisted: false,
      discount: 25,
      tags: ['bestseller', 'noise-cancelling'],
      freeShipping: true,
      description: 'Industry-leading noise canceling headphones',
      specifications: {
        type: 'Over-ear',
        connectivity: 'Bluetooth 5.2',
        battery: '30-hour battery life',
        features: 'Active Noise Canceling'
      }
    },
    {
      id: 'prod_005',
      name: 'iPad Air 11" M2',
      brand: 'Apple',
      category: 'Tablets',
      price: 599.99,
      originalPrice: 699.99,
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
      rating: 4.5,
      reviewCount: 423,
      inStock: false,
      isWishlisted: false,
      discount: 14,
      tags: ['sale', 'creative'],
      freeShipping: false,
      description: 'Powerful tablet for creativity and productivity',
      specifications: {
        processor: 'M2 chip',
        display: '11-inch Liquid Retina',
        storage: '128GB',
        connectivity: 'Wi-Fi 6E'
      }
    },
    {
      id: 'prod_006',
      name: 'Dell XPS 13 Plus',
      brand: 'Dell',
      category: 'Laptops',
      price: 1199.99,
      originalPrice: 1399.99,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
      rating: 4.3,
      reviewCount: 387,
      inStock: true,
      isWishlisted: false,
      discount: 14,
      tags: ['ultrabook', 'portable'],
      freeShipping: true,
      description: 'Ultra-thin laptop with premium design',
      specifications: {
        processor: 'Intel Core i7-1360P',
        memory: '16GB LPDDR5',
        storage: '512GB SSD',
        display: '13.4-inch InfinityEdge'
      }
    }
  ];

  useEffect(() => {
    setProducts(mockProducts);
    applyFilters(mockProducts);
  }, []);

  useEffect(() => {
    applyFilters(products);
  }, [filters, sortBy, sortOrder, searchQuery]);

  useEffect(() => {
    updateURL();
  }, [filters, searchQuery, sortBy, sortOrder]);

  const updateURL = () => {
    const params = new URLSearchParams();
    
    if (searchQuery) params.set('q', searchQuery);
    if (filters.category && filters.category !== 'All Categories') params.set('category', filters.category);
    if (filters.brand.length > 0) filters.brand.forEach(b => params.append('brand', b));
    if (filters.priceMin) params.set('priceMin', filters.priceMin);
    if (filters.priceMax) params.set('priceMax', filters.priceMax);
    if (filters.rating) params.set('rating', filters.rating);
    if (filters.inStock) params.set('inStock', 'true');
    if (filters.onSale) params.set('onSale', 'true');
    if (filters.freeShipping) params.set('freeShipping', 'true');
    if (filters.tags.length > 0) filters.tags.forEach(t => params.append('tags', t));
    if (sortBy !== 'relevance') params.set('sortBy', sortBy);
    if (sortOrder !== 'desc') params.set('sortOrder', sortOrder);

    setSearchParams(params);
  };

  const applyFilters = useCallback((productList) => {
    let filtered = [...productList];

    // Search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    // Category filter
    if (filters.category && filters.category !== 'All Categories') {
      filtered = filtered.filter(product => 
        product.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    // Brand filter
    if (filters.brand.length > 0) {
      filtered = filtered.filter(product => 
        filters.brand.includes(product.brand)
      );
    }

    // Price filter
    if (filters.priceMin) {
      filtered = filtered.filter(product => 
        product.price >= parseFloat(filters.priceMin)
      );
    }
    if (filters.priceMax) {
      filtered = filtered.filter(product => 
        product.price <= parseFloat(filters.priceMax)
      );
    }

    // Rating filter
    if (filters.rating) {
      filtered = filtered.filter(product => 
        product.rating >= parseFloat(filters.rating)
      );
    }

    // Stock filter
    if (filters.inStock) {
      filtered = filtered.filter(product => product.inStock);
    }

    // Sale filter
    if (filters.onSale) {
      filtered = filtered.filter(product => product.discount > 0);
    }

    // Free shipping filter
    if (filters.freeShipping) {
      filtered = filtered.filter(product => product.freeShipping);
    }

    // Tags filter
    if (filters.tags.length > 0) {
      filtered = filtered.filter(product =>
        filters.tags.some(tag => product.tags.includes(tag))
      );
    }

    // Sorting
    filtered.sort((a, b) => {
      let aValue, bValue;

      switch (sortBy) {
        case 'price':
          aValue = a.price;
          bValue = b.price;
          break;
        case 'rating':
          aValue = a.rating;
          bValue = b.rating;
          break;
        case 'reviews':
          aValue = a.reviewCount;
          bValue = b.reviewCount;
          break;
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'discount':
          aValue = a.discount;
          bValue = b.discount;
          break;
        case 'newest':
          // Mock newest by id
          aValue = parseInt(a.id.split('_')[1]);
          bValue = parseInt(b.id.split('_')[1]);
          break;
        default: // relevance
          aValue = a.rating * a.reviewCount;
          bValue = b.rating * b.reviewCount;
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredProducts(filtered);
  }, [searchQuery, filters, sortBy, sortOrder]);

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    // Generate suggestions
    if (query.length > 1) {
      const suggestions = [
        ...new Set([
          ...mockProducts
            .filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
            .map(p => p.name)
            .slice(0, 3),
          ...mockProducts
            .filter(p => p.brand.toLowerCase().includes(query.toLowerCase()))
            .map(p => p.brand)
            .slice(0, 2),
          ...mockProducts
            .filter(p => p.category.toLowerCase().includes(query.toLowerCase()))
            .map(p => p.category)
            .slice(0, 2)
        ])
      ].slice(0, 5);
      
      setSuggestions(suggestions);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleFilterChange = (filterType, value, checked = true) => {
    setFilters(prev => {
      switch (filterType) {
        case 'brand':
        case 'tags':
          if (checked) {
            return {
              ...prev,
              [filterType]: [...prev[filterType], value]
            };
          } else {
            return {
              ...prev,
              [filterType]: prev[filterType].filter(item => item !== value)
            };
          }
        default:
          return {
            ...prev,
            [filterType]: value
          };
      }
    });
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      brand: [],
      priceMin: '',
      priceMax: '',
      rating: '',
      inStock: false,
      onSale: false,
      freeShipping: false,
      tags: []
    });
    setSearchQuery('');
  };

  const handleWishlistToggle = async (productId) => {
    try {
      setFilteredProducts(prev =>
        prev.map(product =>
          product.id === productId
            ? { ...product, isWishlisted: !product.isWishlisted }
            : product
        )
      );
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
    toast.success('Added to cart');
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

  const activeFiltersCount = Object.entries(filters).reduce((count, [key, value]) => {
    if (Array.isArray(value)) {
      return count + value.length;
    }
    return count + (value ? 1 : 0);
  }, 0) + (searchQuery ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="lg:w-1/4">
          <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-4">
            {/* Filter Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <FunnelIcon className="h-5 w-5 mr-2" />
                Filters
                {activeFiltersCount > 0 && (
                  <span className="ml-2 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
              </h3>
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-gray-500 hover:text-gray-700"
                >
                  Clear All
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Category</h4>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Brand Filter */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Brand</h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {brands.map(brand => (
                  <label key={brand} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.brand.includes(brand)}
                      onChange={(e) => handleFilterChange('brand', brand, e.target.checked)}
                      className="rounded border-gray-300 text-blue-600 mr-2"
                    />
                    <span className="text-sm text-gray-700">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Price Range</h4>
              <div className="space-y-2">
                <div className="flex space-x-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.priceMin}
                    onChange={(e) => handleFilterChange('priceMin', e.target.value)}
                    className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.priceMax}
                    onChange={(e) => handleFilterChange('priceMax', e.target.value)}
                    className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  {priceRanges.map(range => (
                    <button
                      key={range.label}
                      onClick={() => {
                        handleFilterChange('priceMin', range.min.toString());
                        handleFilterChange('priceMax', range.max === 9999999 ? '' : range.max.toString());
                      }}
                      className="block w-full text-left text-sm text-blue-600 hover:text-blue-700 py-1"
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Rating Filter */}
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-3">Customer Rating</h4>
              <div className="space-y-2">
                {ratingOptions.map(option => (
                  <label key={option.value} className="flex items-center">
                    <input
                      type="radio"
                      name="rating"
                      value={option.value}
                      checked={filters.rating === option.value}
                      onChange={(e) => handleFilterChange('rating', e.target.value)}
                      className="mr-2"
                    />
                    <div className="flex items-center space-x-1">
                      {renderStars(parseInt(option.value))}
                      <span className="text-sm text-gray-700 ml-1">& Up</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Quick Filters */}
            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.inStock}
                  onChange={(e) => handleFilterChange('inStock', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 mr-2"
                />
                <span className="text-sm text-gray-700">In Stock Only</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.onSale}
                  onChange={(e) => handleFilterChange('onSale', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 mr-2"
                />
                <span className="text-sm text-gray-700">On Sale</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.freeShipping}
                  onChange={(e) => handleFilterChange('freeShipping', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 mr-2"
                />
                <span className="text-sm text-gray-700">Free Shipping</span>
              </label>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {/* Search Bar */}
          <div className="relative mb-6">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => setShowSuggestions(suggestions.length > 0)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Search Suggestions */}
            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute z-10 w-full bg-white border border-gray-200 rounded-lg mt-1 shadow-lg">
                {suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setSearchQuery(suggestion);
                      setShowSuggestions(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg"
                  >
                    <MagnifyingGlassIcon className="inline h-4 w-4 text-gray-400 mr-2" />
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Results Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <p className="text-gray-700">
                <span className="font-semibold">{filteredProducts.length}</span> products found
                {searchQuery && (
                  <span className="text-gray-500"> for "{searchQuery}"</span>
                )}
              </p>
              
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden flex items-center space-x-2 text-gray-600 hover:text-gray-900"
              >
                <AdjustmentsHorizontalIcon className="h-5 w-5" />
                <span>Filters</span>
                {activeFiltersCount > 0 && (
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
              </button>
            </div>

            <div className="flex items-center space-x-4">
              {/* View Toggle */}
              <div className="flex items-center space-x-1 border border-gray-300 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-l-lg ${
                    viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Squares2X2Icon className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-r-lg ${
                    viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <ListBulletIcon className="h-4 w-4" />
                </button>
              </div>

              {/* Sort Options */}
              <div className="flex items-center space-x-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      Sort by {option.label}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                  className="p-2 border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  {sortOrder === 'asc' ? (
                    <ChevronUpIcon className="h-4 w-4" />
                  ) : (
                    <ChevronDownIcon className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {searchQuery && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                  Search: {searchQuery}
                  <button
                    onClick={() => setSearchQuery('')}
                    className="ml-2 hover:text-blue-900"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                </span>
              )}
              {filters.category && filters.category !== 'All Categories' && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                  Category: {filters.category}
                  <button
                    onClick={() => handleFilterChange('category', '')}
                    className="ml-2 hover:text-blue-900"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                </span>
              )}
              {filters.brand.map(brand => (
                <span key={brand} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                  Brand: {brand}
                  <button
                    onClick={() => handleFilterChange('brand', brand, false)}
                    className="ml-2 hover:text-blue-900"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* Products Grid/List */}
          {loading ? (
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                : 'grid-cols-1'
            }`}>
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-gray-200 rounded-lg animate-pulse" style={{ height: viewMode === 'grid' ? '320px' : '200px' }}></div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className={`grid gap-6 ${
              viewMode === 'grid'
                ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                : 'grid-cols-1'
            }`}>
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className={`bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200 ${
                    viewMode === 'list' ? 'flex' : ''
                  }`}
                >
                  {/* Product Image */}
                  <div className={`relative bg-gray-100 ${
                    viewMode === 'list' ? 'w-48 h-48' : 'aspect-square'
                  }`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    
                    {product.discount > 0 && (
                      <div className="absolute top-2 left-2">
                        <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                          -{product.discount}%
                        </span>
                      </div>
                    )}

                    {!product.inStock && (
                      <div className="absolute inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center">
                        <span className="bg-white text-gray-900 px-3 py-1 rounded-full text-sm font-medium">
                          Out of Stock
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Product Info */}
                  <div className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                    <Link
                      to={`/product/${product.id}`}
                      className="font-semibold text-gray-900 hover:text-blue-600 line-clamp-2 mb-1"
                    >
                      {product.name}
                    </Link>
                    
                    <p className="text-sm text-gray-600 mb-2">{product.brand}</p>

                    {/* Rating */}
                    <div className="flex items-center space-x-2 mb-2">
                      {renderStars(product.rating)}
                      <span className="text-sm text-gray-600">
                        {product.rating} ({product.reviewCount})
                      </span>
                    </div>

                    {viewMode === 'list' && (
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {product.description}
                      </p>
                    )}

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
          ) : (
            <div className="text-center py-12">
              <MagnifyingGlassIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search or filter criteria
              </p>
              <button
                onClick={clearFilters}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdvancedSearch;