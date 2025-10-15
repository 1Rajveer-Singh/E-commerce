import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import ProductCard from '../components/ui/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { formatCurrency, debounce } from '../lib/utils';

const ShopPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'name');
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Fallback product data - same as HomePage for consistency
  const fallbackProducts = [
    {
      _id: '1',
      name: 'Premium Wireless Headphones',
      price: 299.99,
      originalPrice: 399.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      category: { name: 'Audio', _id: 'audio' },
      rating: 4.8,
      reviewCount: 324,
      inStock: true,
      description: 'High-quality wireless headphones with noise cancellation',
      features: ['Noise Cancellation', 'Bluetooth 5.0', '30hr Battery']
    },
    {
      _id: '2',
      name: 'Gaming Mechanical Keyboard',
      price: 149.99,
      originalPrice: 199.99,
      image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500',
      category: { name: 'Gaming', _id: 'gaming' },
      rating: 4.6,
      reviewCount: 156,
      inStock: true,
      description: 'RGB mechanical keyboard with custom switches',
      features: ['RGB Lighting', 'Mechanical Switches', 'Gaming Mode']
    },
    {
      _id: '3',
      name: 'Smartphone Pro Max',
      price: 1199.99,
      originalPrice: 1299.99,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
      category: { name: 'Smartphones', _id: 'smartphones' },
      rating: 4.9,
      reviewCount: 892,
      inStock: true,
      description: 'Latest flagship smartphone with advanced camera system',
      features: ['5G Ready', 'Triple Camera', '512GB Storage']
    },
    {
      _id: '4',
      name: '4K Gaming Monitor',
      price: 599.99,
      originalPrice: 699.99,
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
      category: { name: 'Monitors', _id: 'monitors' },
      rating: 4.7,
      reviewCount: 234,
      inStock: true,
      description: 'Ultra-wide 4K gaming monitor with HDR support',
      features: ['4K Resolution', 'HDR10', '144Hz Refresh']
    },
    {
      _id: '5',
      name: 'Wireless Mouse Pro',
      price: 79.99,
      originalPrice: 99.99,
      image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500',
      category: { name: 'Accessories', _id: 'accessories' },
      rating: 4.5,
      reviewCount: 167,
      inStock: true,
      description: 'Precision wireless mouse for professionals and gamers',
      features: ['Wireless', 'Ergonomic', 'RGB Lighting']
    },
    {
      _id: '6',
      name: 'Tablet Ultra',
      price: 899.99,
      originalPrice: 999.99,
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
      category: { name: 'Tablets', _id: 'tablets' },
      rating: 4.6,
      reviewCount: 445,
      inStock: true,
      description: 'Professional tablet with stylus support and all-day battery',
      features: ['Stylus Support', '12hr Battery', 'Face Recognition']
    },
    {
      _id: '7',
      name: 'Smart Watch Series X',
      price: 399.99,
      originalPrice: 499.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      category: { name: 'Wearables', _id: 'wearables' },
      rating: 4.4,
      reviewCount: 678,
      inStock: true,
      description: 'Advanced smartwatch with health monitoring and GPS',
      features: ['Health Tracking', 'GPS', 'Water Resistant']
    },
    {
      _id: '8',
      name: 'Gaming Laptop Elite',
      price: 1899.99,
      originalPrice: 2199.99,
      image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500',
      category: { name: 'Laptops', _id: 'laptops' },
      rating: 4.8,
      reviewCount: 223,
      inStock: false,
      description: 'High-performance gaming laptop with RTX graphics',
      features: ['RTX Graphics', '32GB RAM', '1TB SSD']
    }
  ];

  const categories = [
    { _id: 'all', name: 'All Categories' },
    { _id: 'audio', name: 'Audio' },
    { _id: 'gaming', name: 'Gaming' },
    { _id: 'smartphones', name: 'Smartphones' },
    { _id: 'monitors', name: 'Monitors' },
    { _id: 'accessories', name: 'Accessories' },
    { _id: 'tablets', name: 'Tablets' },
    { _id: 'wearables', name: 'Wearables' },
    { _id: 'laptops', name: 'Laptops' }
  ];

  // Debounced search function
  const debouncedSearch = debounce((term) => {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set('search', term);
    } else {
      params.delete('search');
    }
    setSearchParams(params);
  }, 300);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = fallbackProducts;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply category filter
    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category._id === selectedCategory);
    }

    // Apply price range filter
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'reviews':
        filtered.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'name':
      default:
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    return filtered;
  }, [searchTerm, selectedCategory, priceRange, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Update search params when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchTerm) params.set('search', searchTerm);
    if (selectedCategory !== 'all') params.set('category', selectedCategory);
    if (sortBy !== 'name') params.set('sort', sortBy);
    setSearchParams(params);
  }, [searchTerm, selectedCategory, sortBy, setSearchParams]);

  const handleAddToCart = (product) => {
    toast.success(`${product.name} added to cart!`);
  };

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setPriceRange([0, 2000]);
    setSortBy('name');
    setCurrentPage(1);
    setSearchParams({});
  };

  return (
    <>
      <Helmet>
        <title>Shop - Elecxo Electronics Store</title>
        <meta name="description" content="Browse our extensive collection of electronics, gadgets, and tech accessories. Find the best deals on laptops, smartphones, headphones, and more." />
      </Helmet>
      
      <div className="min-h-screen bg-gray-50">
        <div className="container-custom py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Shop</h1>
            <p className="text-gray-600">Discover amazing electronics and tech accessories</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="bg-white rounded-lg p-6 shadow-sm sticky top-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Filters</h3>
                  <button 
                    onClick={resetFilters}
                    className="text-sm text-blue-600 hover:text-blue-800"
                  >
                    Clear All
                  </button>
                </div>

                {/* Search */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      debouncedSearch(e.target.value);
                    }}
                    placeholder="Search products..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Category Filter */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {categories.map(category => (
                      <option key={category._id} value={category._id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range: {formatCurrency(priceRange[0])} - {formatCurrency(priceRange[1])}
                  </label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="2000"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="w-full"
                    />
                    <input
                      type="range"
                      min="0"
                      max="2000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1">
              {/* Toolbar */}
              <div className="bg-white rounded-lg p-4 mb-6 shadow-sm">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="text-gray-600">
                    {filteredProducts.length} products found
                    {searchTerm && ` for "${searchTerm}"`}
                  </div>
                  
                  <div className="flex items-center gap-4">
                    {/* Sort */}
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="name">Sort by Name</option>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                      <option value="rating">Highest Rated</option>
                      <option value="reviews">Most Reviews</option>
                    </select>

                    {/* View Mode */}
                    <div className="flex border border-gray-300 rounded-md">
                      <button
                        onClick={() => setViewMode('grid')}
                        className={`px-3 py-2 ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}
                      >
                        Grid
                      </button>
                      <button
                        onClick={() => setViewMode('list')}
                        className={`px-3 py-2 ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600'}`}
                      >
                        List
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Products Grid */}
              {loading ? (
                <div className="flex justify-center py-12">
                  <LoadingSpinner size="large" />
                </div>
              ) : (
                <>
                  {paginatedProducts.length > 0 ? (
                    <div className={`grid gap-6 ${viewMode === 'grid' 
                      ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' 
                      : 'grid-cols-1'}`}>
                      {paginatedProducts.map(product => (
                        <ProductCard 
                          key={product._id} 
                          product={product}
                          onAddToCart={handleAddToCart}
                          viewMode={viewMode}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <div className="text-6xl mb-4">🔍</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
                      <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria</p>
                      <button 
                        onClick={resetFilters}
                        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                      >
                        Clear Filters
                      </button>
                    </div>
                  )}

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="mt-8 flex justify-center">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                          disabled={currentPage === 1}
                          className="px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                        >
                          Previous
                        </button>
                        
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`px-3 py-2 border rounded-md ${
                              currentPage === page 
                                ? 'bg-blue-600 text-white border-blue-600' 
                                : 'border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            {page}
                          </button>
                        ))}
                        
                        <button
                          onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                          disabled={currentPage === totalPages}
                          className="px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </main>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShopPage;