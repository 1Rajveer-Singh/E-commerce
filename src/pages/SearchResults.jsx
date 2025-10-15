import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  XMarkIcon,
  StarIcon,
  HeartIcon,
  EyeIcon,
  Squares2X2Icon,
  ListBulletIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';

const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [wishlist, setWishlist] = useState(new Set());

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedBrand, setSelectedBrand] = useState(searchParams.get('brand') || '');
  const [priceRange, setPriceRange] = useState([
    parseInt(searchParams.get('minPrice')) || 0,
    parseInt(searchParams.get('maxPrice')) || 5000
  ]);
  const [minRating, setMinRating] = useState(parseFloat(searchParams.get('rating')) || 0);
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'relevance');
  const [inStock, setInStock] = useState(searchParams.get('inStock') === 'true');
  const [onSale, setOnSale] = useState(searchParams.get('onSale') === 'true');

  // Mock products data
  const allProducts = [
    {
      id: 1,
      name: 'iPhone 15 Pro Max',
      description: 'The most advanced iPhone with titanium design and powerful A17 Pro chip.',
      price: 1199,
      salePrice: 1099,
      category: 'electronics',
      subcategory: 'smartphones',
      brand: 'Apple',
      images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500'],
      rating: 4.8,
      reviewCount: 1256,
      stock: 25,
      featured: true,
      tags: ['smartphone', 'apple', 'premium', '5G', 'titanium']
    },
    {
      id: 2,
      name: 'Samsung Galaxy S24 Ultra',
      description: 'Premium Android smartphone with S Pen and advanced camera system.',
      price: 1299,
      category: 'electronics',
      subcategory: 'smartphones',
      brand: 'Samsung',
      images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500'],
      rating: 4.7,
      reviewCount: 892,
      stock: 18,
      featured: true,
      tags: ['smartphone', 'samsung', 'android', 'S-pen']
    },
    {
      id: 3,
      name: 'MacBook Pro 16"',
      description: 'Powerful laptop with M3 Pro chip for professional workflows.',
      price: 2499,
      salePrice: 2299,
      category: 'electronics',
      subcategory: 'laptops',
      brand: 'Apple',
      images: ['https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500'],
      rating: 4.9,
      reviewCount: 445,
      stock: 12,
      tags: ['laptop', 'apple', 'professional', 'M3']
    },
    {
      id: 4,
      name: 'Sony WH-1000XM5',
      description: 'Industry-leading noise canceling wireless headphones.',
      price: 399,
      salePrice: 299,
      category: 'electronics',
      subcategory: 'audio',
      brand: 'Sony',
      images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'],
      rating: 4.6,
      reviewCount: 678,
      stock: 35,
      tags: ['headphones', 'sony', 'wireless', 'noise-canceling']
    },
    {
      id: 5,
      name: 'Nike Air Max 270',
      description: 'Comfortable running shoes with Max Air unit for superior cushioning.',
      price: 150,
      salePrice: 119,
      category: 'clothing',
      subcategory: 'shoes',
      brand: 'Nike',
      images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500'],
      rating: 4.4,
      reviewCount: 234,
      stock: 50,
      tags: ['shoes', 'nike', 'running', 'comfortable']
    },
    {
      id: 6,
      name: 'Dell XPS 13',
      description: 'Ultra-thin laptop with InfinityEdge display and premium build quality.',
      price: 1199,
      category: 'electronics',
      subcategory: 'laptops',
      brand: 'Dell',
      images: ['https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'],
      rating: 4.5,
      reviewCount: 567,
      stock: 0,
      tags: ['laptop', 'dell', 'ultrabook', 'portable']
    },
    {
      id: 7,
      name: 'Adidas Ultraboost 22',
      description: 'Premium running shoes with responsive Boost cushioning.',
      price: 180,
      category: 'clothing',
      subcategory: 'shoes',
      brand: 'Adidas',
      images: ['https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500'],
      rating: 4.3,
      reviewCount: 445,
      stock: 30,
      tags: ['shoes', 'adidas', 'running', 'boost']
    },
    {
      id: 8,
      name: 'AirPods Pro (2nd Gen)',
      description: 'Wireless earbuds with active noise cancellation and spatial audio.',
      price: 249,
      salePrice: 199,
      category: 'electronics',
      subcategory: 'audio',
      brand: 'Apple',
      images: ['https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500'],
      rating: 4.7,
      reviewCount: 2134,
      stock: 45,
      tags: ['earbuds', 'apple', 'wireless', 'noise-canceling']
    }
  ];

  const categories = [
    { value: 'electronics', label: 'Electronics' },
    { value: 'clothing', label: 'Clothing & Fashion' },
    { value: 'home', label: 'Home & Garden' },
    { value: 'sports', label: 'Sports & Outdoors' }
  ];

  const brands = [...new Set(allProducts.map(product => product.brand))];

  useEffect(() => {
    setTimeout(() => {
      setProducts(allProducts);
      setLoading(false);
    }, 500);
  }, []);

  // Filter and search products
  useEffect(() => {
    let filtered = [...products];

    // Search query filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.tags.some(tag => tag.toLowerCase().includes(query)) ||
        product.category.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Brand filter
    if (selectedBrand) {
      filtered = filtered.filter(product => product.brand === selectedBrand);
    }

    // Price range filter
    filtered = filtered.filter(product => {
      const price = product.salePrice || product.price;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    // Rating filter
    if (minRating > 0) {
      filtered = filtered.filter(product => product.rating >= minRating);
    }

    // Stock filter
    if (inStock) {
      filtered = filtered.filter(product => product.stock > 0);
    }

    // Sale filter
    if (onSale) {
      filtered = filtered.filter(product => product.salePrice);
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return (a.salePrice || a.price) - (b.salePrice || b.price);
        case 'price-high':
          return (b.salePrice || b.price) - (a.salePrice || a.price);
        case 'rating':
          return b.rating - a.rating;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'newest':
          return b.id - a.id;
        default: // relevance
          // Simple relevance based on search query matches
          if (!searchQuery.trim()) return 0;
          const aMatches = getRelevanceScore(a, searchQuery);
          const bMatches = getRelevanceScore(b, searchQuery);
          return bMatches - aMatches;
      }
    });

    setFilteredProducts(filtered);
  }, [products, searchQuery, selectedCategory, selectedBrand, priceRange, minRating, sortBy, inStock, onSale]);

  // Update URL params when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    
    if (searchQuery) params.set('q', searchQuery);
    if (selectedCategory) params.set('category', selectedCategory);
    if (selectedBrand) params.set('brand', selectedBrand);
    if (priceRange[0] > 0) params.set('minPrice', priceRange[0].toString());
    if (priceRange[1] < 5000) params.set('maxPrice', priceRange[1].toString());
    if (minRating > 0) params.set('rating', minRating.toString());
    if (sortBy !== 'relevance') params.set('sort', sortBy);
    if (inStock) params.set('inStock', 'true');
    if (onSale) params.set('onSale', 'true');

    setSearchParams(params, { replace: true });
  }, [searchQuery, selectedCategory, selectedBrand, priceRange, minRating, sortBy, inStock, onSale, setSearchParams]);

  const getRelevanceScore = (product, query) => {
    const q = query.toLowerCase();
    let score = 0;
    
    if (product.name.toLowerCase().includes(q)) score += 10;
    if (product.brand.toLowerCase().includes(q)) score += 8;
    if (product.description.toLowerCase().includes(q)) score += 5;
    product.tags.forEach(tag => {
      if (tag.toLowerCase().includes(q)) score += 3;
    });
    
    return score;
  };

  const toggleWishlist = (productId) => {
    const newWishlist = new Set(wishlist);
    if (newWishlist.has(productId)) {
      newWishlist.delete(productId);
      toast.success('Removed from wishlist');
    } else {
      newWishlist.add(productId);
      toast.success('Added to wishlist');
    }
    setWishlist(newWishlist);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedBrand('');
    setPriceRange([0, 5000]);
    setMinRating(0);
    setSortBy('relevance');
    setInStock(false);
    setOnSale(false);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <StarIcon
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? 'text-yellow-400 fill-current'
            : 'text-gray-300'
        }`}
      />
    ));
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
      <div className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {searchQuery ? `Search Results for "${searchQuery}"` : 'Search Products'}
              </h1>
              <p className="text-gray-600">
                {filteredProducts.length} product(s) found
                {selectedCategory && ` in ${categories.find(c => c.value === selectedCategory)?.label}`}
                {selectedBrand && ` by ${selectedBrand}`}
              </p>
            </div>

            {/* Search Bar */}
            <div className="w-full lg:w-96">
              <div className="relative">
                <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Active Filters */}
          {(selectedCategory || selectedBrand || minRating > 0 || inStock || onSale) && (
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="text-sm text-gray-600">Active filters:</span>
              
              {selectedCategory && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                  {categories.find(c => c.value === selectedCategory)?.label}
                  <button
                    onClick={() => setSelectedCategory('')}
                    className="ml-1 text-blue-600 hover:text-blue-800"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                </span>
              )}
              
              {selectedBrand && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800">
                  Brand: {selectedBrand}
                  <button
                    onClick={() => setSelectedBrand('')}
                    className="ml-1 text-green-600 hover:text-green-800"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                </span>
              )}
              
              {minRating > 0 && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-800">
                  {minRating}+ Stars
                  <button
                    onClick={() => setMinRating(0)}
                    className="ml-1 text-yellow-600 hover:text-yellow-800"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                </span>
              )}
              
              {inStock && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-800">
                  In Stock Only
                  <button
                    onClick={() => setInStock(false)}
                    className="ml-1 text-purple-600 hover:text-purple-800"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                </span>
              )}
              
              {onSale && (
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-red-100 text-red-800">
                  On Sale
                  <button
                    onClick={() => setOnSale(false)}
                    className="ml-1 text-red-600 hover:text-red-800"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                </span>
              )}
              
              <button
                onClick={clearFilters}
                className="text-sm text-gray-600 hover:text-gray-800 underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:w-1/4 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="lg:hidden text-gray-400 hover:text-gray-600"
                >
                  <XMarkIcon className="h-5 w-5" />
                </button>
              </div>

              {/* Category Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Categories</option>
                  {categories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Brand Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Brand
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Brands</option>
                  {brands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price Range
                </label>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    step="50"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Rating Filter */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Rating
                </label>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map((rating) => (
                    <label key={rating} className="flex items-center">
                      <input
                        type="radio"
                        name="rating"
                        value={rating}
                        checked={minRating === rating}
                        onChange={(e) => setMinRating(parseInt(e.target.value))}
                        className="mr-2"
                      />
                      <div className="flex items-center space-x-1">
                        {Array.from({ length: rating }, (_, i) => (
                          <StarIcon key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                        ))}
                        <span className="text-sm text-gray-600">& up</span>
                      </div>
                    </label>
                  ))}
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="rating"
                      value={0}
                      checked={minRating === 0}
                      onChange={(e) => setMinRating(parseInt(e.target.value))}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-600">Any rating</span>
                  </label>
                </div>
              </div>

              {/* Additional Filters */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Filters
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={inStock}
                      onChange={(e) => setInStock(e.target.checked)}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">In Stock Only</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={onSale}
                      onChange={(e) => setOnSale(e.target.checked)}
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">On Sale</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Toolbar */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden flex items-center space-x-2 text-gray-600 hover:text-gray-800"
                  >
                    <FunnelIcon className="h-5 w-5" />
                    <span>Filters</span>
                  </button>
                  
                  <span className="text-sm text-gray-600">
                    {filteredProducts.length} results
                  </span>
                </div>

                <div className="flex items-center space-x-4">
                  {/* Sort */}
                  <div className="flex items-center space-x-2">
                    <label className="text-sm text-gray-600">Sort by:</label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="relevance">Relevance</option>
                      <option value="name">Name</option>
                      <option value="price-low">Price (Low to High)</option>
                      <option value="price-high">Price (High to Low)</option>
                      <option value="rating">Highest Rated</option>
                      <option value="newest">Newest</option>
                    </select>
                  </div>

                  {/* View Mode */}
                  <div className="flex items-center space-x-1 border border-gray-300 rounded-md">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 ${
                        viewMode === 'grid'
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-600 hover:text-gray-800'
                      }`}
                    >
                      <Squares2X2Icon className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 ${
                        viewMode === 'list'
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-600 hover:text-gray-800'
                      }`}
                    >
                      <ListBulletIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Results */}
            {filteredProducts.length > 0 ? (
              <div className={`grid ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'grid-cols-1 gap-4'
              }`}>
                {filteredProducts.map((product) => {
                  const discountPercentage = product.salePrice 
                    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
                    : 0;

                  return (
                    <div key={product.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 group">
                      {/* Product Image */}
                      <div className="relative overflow-hidden rounded-t-lg">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        
                        {/* Badges */}
                        <div className="absolute top-2 left-2 space-y-1">
                          {product.featured && (
                            <span className="inline-block px-2 py-1 bg-blue-600 text-white text-xs font-semibold rounded">
                              Featured
                            </span>
                          )}
                          {discountPercentage > 0 && (
                            <span className="inline-block px-2 py-1 bg-red-600 text-white text-xs font-semibold rounded">
                              -{discountPercentage}%
                            </span>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="absolute top-2 right-2 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button
                            onClick={() => toggleWishlist(product.id)}
                            className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
                          >
                            {wishlist.has(product.id) ? (
                              <HeartIconSolid className="h-5 w-5 text-red-600" />
                            ) : (
                              <HeartIcon className="h-5 w-5 text-gray-600" />
                            )}
                          </button>
                          <Link
                            to={`/product/${product.id}`}
                            className="flex items-center justify-center p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
                          >
                            <EyeIcon className="h-5 w-5 text-gray-600" />
                          </Link>
                        </div>

                        {/* Stock indicator */}
                        {product.stock < 10 && product.stock > 0 && (
                          <div className="absolute bottom-2 left-2">
                            <span className="inline-block px-2 py-1 bg-orange-600 text-white text-xs font-semibold rounded">
                              Only {product.stock} left
                            </span>
                          </div>
                        )}
                        {product.stock === 0 && (
                          <div className="absolute inset-0 bg-gray-900 bg-opacity-50 flex items-center justify-center">
                            <span className="bg-red-600 text-white px-3 py-1 rounded-md font-semibold">
                              Out of Stock
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Product Info */}
                      <div className="p-4">
                        <div className="mb-2">
                          <Link
                            to={`/product/${product.id}`}
                            className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2 hover:text-blue-600 transition-colors duration-200"
                          >
                            {product.name}
                          </Link>
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {product.description}
                          </p>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center space-x-1 mb-2">
                          <div className="flex space-x-1">
                            {renderStars(product.rating)}
                          </div>
                          <span className="text-sm text-gray-600">
                            ({product.reviewCount})
                          </span>
                        </div>

                        {/* Price */}
                        <div className="flex items-center space-x-2 mb-3">
                          {product.salePrice ? (
                            <>
                              <span className="text-lg font-bold text-red-600">
                                ${product.salePrice}
                              </span>
                              <span className="text-sm text-gray-500 line-through">
                                ${product.price}
                              </span>
                            </>
                          ) : (
                            <span className="text-lg font-bold text-gray-900">
                              ${product.price}
                            </span>
                          )}
                        </div>

                        {/* Brand */}
                        <div className="mb-3">
                          <span className="text-sm text-gray-500">
                            by <span className="font-medium text-gray-700">{product.brand}</span>
                          </span>
                        </div>

                        {/* Add to Cart Button */}
                        <button
                          disabled={product.stock === 0}
                          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
                        >
                          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <div className="text-gray-400 mb-4">
                  <MagnifyingGlassIcon className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No products found
                </h3>
                <p className="text-gray-600 mb-4">
                  {searchQuery 
                    ? `No results found for "${searchQuery}". Try different keywords or adjust your filters.`
                    : "Try adjusting your search criteria or browse our categories."
                  }
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={clearFilters}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Clear all filters
                  </button>
                  <Link
                    to="/categories"
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    Browse categories
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;