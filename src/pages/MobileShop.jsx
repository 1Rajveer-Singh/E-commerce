import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  FunnelIcon,
  Bars3Icon,
  XMarkIcon,
  AdjustmentsHorizontalIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  ListBulletIcon,
  Squares2X2Icon,
  ChevronLeftIcon,
  FunnelIcon as FunnelSolidIcon
} from '@heroicons/react/24/outline';
import { useResponsive, TouchButton } from '../utils/responsive';
import { MobileProductCard } from '../components/MobileProductCard';
import { MobileFilterDrawer } from '../components/MobileFilterDrawer';
import toast from 'react-hot-toast';

const MobileShop = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { isMobile, isTablet } = useResponsive();
  
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [sortBy, setSortBy] = useState('relevance');
  const [selectedFilters, setSelectedFilters] = useState({
    category: searchParams.get('category') || '',
    priceRange: [0, 5000],
    brand: [],
    rating: 0,
    inStock: false,
    onSale: false
  });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = isMobile ? 10 : 20;

  // Mock data
  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
        name: 'iPhone 15 Pro Max',
        brand: 'Apple',
        price: 1199.99,
        originalPrice: 1299.99,
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
        rating: 4.8,
        reviewCount: 1247,
        category: 'smartphones',
        inStock: true,
        onSale: true,
        features: ['A17 Pro chip', '48MP camera', 'Titanium design'],
        colors: ['Natural', 'Blue', 'White', 'Black']
      },
      {
        id: 2,
        name: 'MacBook Pro M3',
        brand: 'Apple',
        price: 1999.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
        rating: 4.9,
        reviewCount: 892,
        category: 'laptops',
        inStock: true,
        onSale: false,
        features: ['M3 chip', '18-hour battery', 'Liquid Retina XDR'],
        colors: ['Space Gray', 'Silver']
      },
      {
        id: 3,
        name: 'Sony WH-1000XM4',
        brand: 'Sony',
        price: 279.99,
        originalPrice: 349.99,
        image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400',
        rating: 4.7,
        reviewCount: 2156,
        category: 'audio',
        inStock: true,
        onSale: true,
        features: ['Noise cancelling', '30-hour battery', 'Quick charge'],
        colors: ['Black', 'Silver', 'Blue']
      },
      {
        id: 4,
        name: 'Samsung Galaxy S24 Ultra',
        brand: 'Samsung',
        price: 1199.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400',
        rating: 4.6,
        reviewCount: 987,
        category: 'smartphones',
        inStock: false,
        onSale: false,
        features: ['S Pen included', '200MP camera', 'AI features'],
        colors: ['Titanium Gray', 'Titanium Black']
      },
      {
        id: 5,
        name: 'iPad Pro 11-inch',
        brand: 'Apple',
        price: 749.99,
        originalPrice: 899.99,
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
        rating: 4.8,
        reviewCount: 1543,
        category: 'tablets',
        inStock: true,
        onSale: true,
        features: ['M2 chip', 'Liquid Retina display', 'Apple Pencil support'],
        colors: ['Space Gray', 'Silver']
      },
      {
        id: 6,
        name: 'Dell XPS 13',
        brand: 'Dell',
        price: 899.99,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
        rating: 4.5,
        reviewCount: 654,
        category: 'laptops',
        inStock: true,
        onSale: false,
        features: ['Intel i7', '16GB RAM', 'InfinityEdge display'],
        colors: ['Platinum Silver']
      }
    ];

    const mockCategories = [
      { id: 'smartphones', name: 'Smartphones', count: 156 },
      { id: 'laptops', name: 'Laptops', count: 89 },
      { id: 'tablets', name: 'Tablets', count: 67 },
      { id: 'audio', name: 'Audio', count: 234 },
      { id: 'gaming', name: 'Gaming', count: 145 },
      { id: 'accessories', name: 'Accessories', count: 389 }
    ];

    setProducts(mockProducts);
    setCategories(mockCategories);
    setLoading(false);
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set('search', query);
    } else {
      params.delete('search');
    }
    setSearchParams(params);
  };

  const handleFilterChange = (filters) => {
    setSelectedFilters(filters);
    setShowFilters(false);
    
    // Update URL params
    const params = new URLSearchParams(searchParams);
    if (filters.category) {
      params.set('category', filters.category);
    } else {
      params.delete('category');
    }
    setSearchParams(params);
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
    // Implement sorting logic here
  };

  const clearFilters = () => {
    setSelectedFilters({
      category: '',
      priceRange: [0, 5000],
      brand: [],
      rating: 0,
      inStock: false,
      onSale: false
    });
    setSearchParams({});
  };

  // Filter and sort products
  const filteredProducts = products.filter(product => {
    // Search filter
    if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.brand.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    
    // Category filter
    if (selectedFilters.category && product.category !== selectedFilters.category) {
      return false;
    }
    
    // Price filter
    if (product.price < selectedFilters.priceRange[0] || product.price > selectedFilters.priceRange[1]) {
      return false;
    }
    
    // Brand filter
    if (selectedFilters.brand.length > 0 && !selectedFilters.brand.includes(product.brand)) {
      return false;
    }
    
    // Rating filter
    if (selectedFilters.rating > 0 && product.rating < selectedFilters.rating) {
      return false;
    }
    
    // Stock filter
    if (selectedFilters.inStock && !product.inStock) {
      return false;
    }
    
    // Sale filter
    if (selectedFilters.onSale && !product.onSale) {
      return false;
    }
    
    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.id - a.id;
      case 'name':
        return a.name.localeCompare(b.name);
      default:
        return 0;
    }
  });

  // Pagination
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + itemsPerPage);

  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Customer Rating' },
    { value: 'newest', label: 'Newest First' },
    { value: 'name', label: 'Name A-Z' }
  ];

  const getActiveFiltersCount = () => {
    let count = 0;
    if (selectedFilters.category) count++;
    if (selectedFilters.brand.length > 0) count += selectedFilters.brand.length;
    if (selectedFilters.rating > 0) count++;
    if (selectedFilters.inStock) count++;
    if (selectedFilters.onSale) count++;
    if (selectedFilters.priceRange[0] > 0 || selectedFilters.priceRange[1] < 5000) count++;
    return count;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gray-50 ${isMobile ? 'pb-20' : ''}`}>
      {/* Mobile Header */}
      {isMobile && (
        <div className="sticky top-0 bg-white border-b border-gray-200 z-20">
          <div className="flex items-center justify-between px-4 py-3">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 text-gray-600"
            >
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900">Shop</h1>
            <div className="w-10"></div>
          </div>
          
          {/* Search Bar */}
          <div className="px-4 pb-3">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      )}

      {/* Desktop Header */}
      {!isMobile && (
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Shop</h1>
                <p className="text-gray-600">Discover amazing products</p>
              </div>
              
              {/* Desktop Search */}
              <div className="relative max-w-md">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={`${isMobile ? 'p-4' : 'max-w-7xl mx-auto p-6'}`}>
        {/* Filters and Sort Bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            {/* Filter Button */}
            <TouchButton
              variant="outline"
              onClick={() => setShowFilters(true)}
              className="relative"
            >
              <FunnelIcon className="h-5 w-5 mr-2" />
              Filters
              {getActiveFiltersCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {getActiveFiltersCount()}
                </span>
              )}
            </TouchButton>

            {/* View Mode Toggle - Desktop Only */}
            {!isMobile && (
              <div className="flex border border-gray-300 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${
                    viewMode === 'grid' 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Squares2X2Icon className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${
                    viewMode === 'list' 
                      ? 'bg-blue-600 text-white' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <ListBulletIcon className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-3">
            {/* Results Count */}
            <span className="text-sm text-gray-600">
              {sortedProducts.length} results
            </span>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
              className={`border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                isMobile ? 'text-sm px-3 py-2' : 'px-4 py-2'
              }`}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filters */}
        {getActiveFiltersCount() > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-sm font-medium text-gray-700">Active filters:</span>
            
            {selectedFilters.category && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                {categories.find(c => c.id === selectedFilters.category)?.name}
                <button
                  onClick={() => handleFilterChange({...selectedFilters, category: ''})}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </span>
            )}
            
            {selectedFilters.brand.map((brand) => (
              <span key={brand} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                {brand}
                <button
                  onClick={() => handleFilterChange({
                    ...selectedFilters, 
                    brand: selectedFilters.brand.filter(b => b !== brand)
                  })}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </span>
            ))}

            {(selectedFilters.priceRange[0] > 0 || selectedFilters.priceRange[1] < 5000) && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                ${selectedFilters.priceRange[0]} - ${selectedFilters.priceRange[1]}
                <button
                  onClick={() => handleFilterChange({...selectedFilters, priceRange: [0, 5000]})}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </span>
            )}

            {selectedFilters.rating > 0 && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                {selectedFilters.rating}+ stars
                <button
                  onClick={() => handleFilterChange({...selectedFilters, rating: 0})}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  <XMarkIcon className="h-4 w-4" />
                </button>
              </span>
            )}

            <button
              onClick={clearFilters}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Products Grid */}
        {paginatedProducts.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <MagnifyingGlassIcon className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600 mb-4">
              We couldn't find any products matching your criteria.
            </p>
            <TouchButton onClick={clearFilters}>
              Clear filters and try again
            </TouchButton>
          </div>
        ) : (
          <div className={`grid gap-6 ${
            isMobile 
              ? 'grid-cols-1 gap-4' 
              : viewMode === 'list' 
              ? 'grid-cols-1' 
              : 'grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          }`}>
            {paginatedProducts.map((product) => (
              <MobileProductCard
                key={product.id}
                product={product}
                layout={isMobile ? 'mobile' : viewMode}
                onAddToCart={(id) => {
                  toast.success('Added to cart');
                  console.log('Add to cart:', id);
                }}
                onWishlistToggle={(id) => {
                  toast.success('Added to wishlist');
                  console.log('Wishlist toggle:', id);
                }}
                onQuickView={(id) => {
                  console.log('Quick view:', id);
                }}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center space-x-2 mt-12">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50"
            >
              Previous
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-2 text-sm font-medium rounded-md ${
                  currentPage === page
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            ))}
            
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Filter Drawer */}
      <MobileFilterDrawer
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        filters={selectedFilters}
        onFiltersChange={handleFilterChange}
        categories={categories}
        brands={Array.from(new Set(products.map(p => p.brand)))}
        onClearAll={clearFilters}
      />
    </div>
  );
};

export default MobileShop;