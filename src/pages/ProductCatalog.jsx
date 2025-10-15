import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FunnelIcon, 
  MagnifyingGlassIcon,
  Squares2X2Icon,
  ListBulletIcon,
  ChevronDownIcon,
  StarIcon,
  HeartIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';

const ProductCatalog = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [wishlist, setWishlist] = useState(new Set());
  
  // Filter states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [showFilters, setShowFilters] = useState(false);

  // Mock data - in a real app, this would come from an API
  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
        name: 'iPhone 15 Pro Max',
        description: 'The most advanced iPhone with titanium design and powerful A17 Pro chip.',
        price: 1199,
        salePrice: 1099,
        category: 'electronics',
        subcategory: 'smartphones',
        brand: 'Apple',
        images: [
          'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
          'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500'
        ],
        rating: 4.8,
        reviewCount: 1256,
        stock: 25,
        featured: true,
        tags: ['smartphone', 'apple', 'premium', '5G'],
        specifications: [
          { key: 'Display', value: '6.7" Super Retina XDR' },
          { key: 'Storage', value: '256GB' },
          { key: 'Camera', value: '48MP Triple Camera' }
        ]
      },
      {
        id: 2,
        name: 'Samsung Galaxy S24 Ultra',
        description: 'Premium Android smartphone with S Pen and advanced camera system.',
        price: 1299,
        category: 'electronics',
        subcategory: 'smartphones',
        brand: 'Samsung',
        images: [
          'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500',
          'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500'
        ],
        rating: 4.7,
        reviewCount: 892,
        stock: 18,
        featured: true,
        tags: ['smartphone', 'samsung', 'android', 'S-pen'],
        specifications: [
          { key: 'Display', value: '6.8" Dynamic AMOLED' },
          { key: 'Storage', value: '512GB' },
          { key: 'Camera', value: '200MP Quad Camera' }
        ]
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
        images: [
          'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500',
          'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500'
        ],
        rating: 4.9,
        reviewCount: 445,
        stock: 12,
        featured: false,
        tags: ['laptop', 'apple', 'professional', 'M3'],
        specifications: [
          { key: 'Processor', value: 'Apple M3 Pro' },
          { key: 'Memory', value: '18GB Unified Memory' },
          { key: 'Storage', value: '512GB SSD' }
        ]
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
        images: [
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
          'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500'
        ],
        rating: 4.6,
        reviewCount: 678,
        stock: 35,
        featured: true,
        tags: ['headphones', 'sony', 'wireless', 'noise-canceling'],
        specifications: [
          { key: 'Battery Life', value: '30 hours' },
          { key: 'Connectivity', value: 'Bluetooth 5.2' },
          { key: 'Weight', value: '250g' }
        ]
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
        images: [
          'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500',
          'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500'
        ],
        rating: 4.4,
        reviewCount: 234,
        stock: 50,
        featured: false,
        tags: ['shoes', 'nike', 'running', 'comfortable'],
        specifications: [
          { key: 'Material', value: 'Mesh Upper' },
          { key: 'Sole', value: 'Air Max Unit' },
          { key: 'Size Range', value: '6-13' }
        ]
      },
      {
        id: 6,
        name: 'Dyson V15 Detect',
        description: 'Powerful cordless vacuum with laser dust detection.',
        price: 749,
        salePrice: 649,
        category: 'home',
        subcategory: 'appliances',
        brand: 'Dyson',
        images: [
          'https://images.unsplash.com/photo-1558618644-fbd13c73c995?w=500',
          'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=500'
        ],
        rating: 4.5,
        reviewCount: 156,
        stock: 8,
        featured: false,
        tags: ['vacuum', 'dyson', 'cordless', 'cleaning'],
        specifications: [
          { key: 'Battery', value: 'Up to 60 minutes' },
          { key: 'Dustbin', value: '0.77L' },
          { key: 'Weight', value: '3.1kg' }
        ]
      }
    ];

    setTimeout(() => {
      setProducts(mockProducts);
      setFilteredProducts(mockProducts);
      setLoading(false);
    }, 1000);
  }, []);

  // Filter and sort products
  useEffect(() => {
    let filtered = [...products];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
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

    // Price filter
    filtered = filtered.filter(product => {
      const price = product.salePrice || product.price;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    // Sort products
    filtered.sort((a, b) => {
      let aVal, bVal;
      
      switch (sortBy) {
        case 'price':
          aVal = a.salePrice || a.price;
          bVal = b.salePrice || b.price;
          break;
        case 'rating':
          aVal = a.rating;
          bVal = b.rating;
          break;
        case 'name':
          aVal = a.name.toLowerCase();
          bVal = b.name.toLowerCase();
          break;
        default:
          aVal = a.name.toLowerCase();
          bVal = b.name.toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedCategory, selectedBrand, priceRange, sortBy, sortOrder]);

  const categories = [
    { value: 'electronics', label: 'Electronics' },
    { value: 'clothing', label: 'Clothing & Fashion' },
    { value: 'home', label: 'Home & Garden' },
    { value: 'sports', label: 'Sports & Outdoors' }
  ];

  const brands = [...new Set(products.map(product => product.brand))];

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

  const renderProductCard = (product) => {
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
            <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
              {product.name}
            </h3>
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
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Products
          </h1>
          <p className="text-gray-600">
            Discover our amazing collection of products
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:w-1/4 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Filters</h3>

              {/* Search */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Search
                </label>
                <div className="relative">
                  <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search products..."
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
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
                    max="3000"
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

              {/* Clear Filters */}
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('');
                  setSelectedBrand('');
                  setPriceRange([0, 1000]);
                }}
                className="w-full text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                Clear All Filters
              </button>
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
                    {filteredProducts.length} products found
                  </span>
                </div>

                <div className="flex items-center space-x-4">
                  {/* Sort */}
                  <div className="flex items-center space-x-2">
                    <label className="text-sm text-gray-600">Sort by:</label>
                    <select
                      value={`${sortBy}-${sortOrder}`}
                      onChange={(e) => {
                        const [sort, order] = e.target.value.split('-');
                        setSortBy(sort);
                        setSortOrder(order);
                      }}
                      className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="name-asc">Name (A-Z)</option>
                      <option value="name-desc">Name (Z-A)</option>
                      <option value="price-asc">Price (Low to High)</option>
                      <option value="price-desc">Price (High to Low)</option>
                      <option value="rating-desc">Rating (High to Low)</option>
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

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className={`grid ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'grid-cols-1 gap-4'
              }`}>
                {filteredProducts.map(renderProductCard)}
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
                  Try adjusting your search or filter criteria
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('');
                    setSelectedBrand('');
                    setPriceRange([0, 1000]);
                  }}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCatalog;