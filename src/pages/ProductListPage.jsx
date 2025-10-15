import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { 
  Button, 
  Card, 
  Badge, 
  Input, 
  Spinner,
  Modal, 
  Dropdown, 
  ProductCard, 
  ProductQuickView, 
  ProductFilters,
  Breadcrumb 
} from '../components/ui';
import { Filter, Grid, List, ChevronDown, SlidersHorizontal, X } from 'lucide-react';

const ProductListPage = () => {
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // State management
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  
  // Filter states
  const [filters, setFilters] = useState({
    priceRange: [0, 10000],
    brands: [],
    ratings: [],
    availability: [],
    features: []
  });

  // Mock categories for breadcrumb
  const categories = {
    'smartphones': { name: 'Smartphones', parent: 'Electronics' },
    'laptops': { name: 'Laptops', parent: 'Electronics' },
    'headphones': { name: 'Headphones', parent: 'Electronics' },
    'tablets': { name: 'Tablets', parent: 'Electronics' },
    'accessories': { name: 'Accessories', parent: 'Electronics' }
  };

  // Transform categories for ProductFilters component
  const categoryFilters = Object.entries(categories).map(([id, category]) => ({
    id,
    label: category.name,
    count: null // Will be populated when we have real data
  }));

  // Mock brand filters
  const brandFilters = [
    { id: 'apple', label: 'Apple', count: 45 },
    { id: 'samsung', label: 'Samsung', count: 38 },
    { id: 'sony', label: 'Sony', count: 24 },
    { id: 'lg', label: 'LG', count: 18 },
    { id: 'dell', label: 'Dell', count: 32 }
  ];

  // Price range for filters
  const priceRange = { min: 0, max: 10000 };

  // Transform filters state to match ProductFilters expected format
  const selectedFilters = {
    categories: filters.brands || [], // Note: This might need adjustment based on your filter structure
    brands: filters.brands || [],
    priceMin: filters.priceRange ? filters.priceRange[0] : 0,
    priceMax: filters.priceRange ? filters.priceRange[1] : 10000,
    inStock: filters.availability ? filters.availability.includes('inStock') : false,
    rating: filters.ratings && filters.ratings.length > 0 ? Math.min(...filters.ratings) : undefined
  };

  // Sort options
  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Customer Rating' },
    { value: 'newest', label: 'Newest First' },
    { value: 'popularity', label: 'Most Popular' }
  ];

  // Fetch products
  useEffect(() => {
    fetchProducts();
  }, [category, sortBy, currentPage, filters]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      // Build query parameters
      const queryParams = new URLSearchParams();
      if (category) queryParams.set('category', category);
      queryParams.set('sort', sortBy);
      queryParams.set('page', currentPage);
      queryParams.set('limit', '12');
      
      // Add filters to query
      if (filters.brands.length > 0) {
        queryParams.set('brands', filters.brands.join(','));
      }
      if (filters.priceRange[0] > 0 || filters.priceRange[1] < 10000) {
        queryParams.set('minPrice', filters.priceRange[0]);
        queryParams.set('maxPrice', filters.priceRange[1]);
      }

      const response = await fetch(`/api/products?${queryParams}`);
      const data = await response.json();
      
      setProducts(data.products || []);
      setTotalPages(Math.ceil(data.total / 12));
    } catch (error) {
      console.error('Error fetching products:', error);
      // Fallback mock data
      setProducts([
        {
          _id: '1',
          name: 'iPhone 15 Pro Max',
          price: 1199,
          originalPrice: 1299,
          image: '/images/iphone-15-pro.jpg',
          rating: 4.8,
          reviews: 2847,
          category: 'smartphones',
          brand: 'Apple',
          inStock: true,
          isNew: true,
          discount: 8
        },
        {
          _id: '2',
          name: 'MacBook Pro M3 16"',
          price: 2499,
          originalPrice: 2699,
          image: '/images/macbook-pro-m3.jpg',
          rating: 4.9,
          reviews: 1654,
          category: 'laptops',
          brand: 'Apple',
          inStock: true,
          isNew: true,
          discount: 7
        },
        {
          _id: '3',
          name: 'Sony WH-1000XM5 Headphones',
          price: 399,
          originalPrice: 449,
          image: '/images/sony-headphones.jpg',
          rating: 4.7,
          reviews: 3921,
          category: 'headphones',
          brand: 'Sony',
          inStock: true,
          discount: 11
        },
        {
          _id: '4',
          name: 'iPad Pro 12.9" M2',
          price: 1099,
          originalPrice: 1199,
          image: '/images/ipad-pro.jpg',
          rating: 4.6,
          reviews: 892,
          category: 'tablets',
          brand: 'Apple',
          inStock: false,
          discount: 8
        },
        {
          _id: '5',
          name: 'AirPods Pro 2nd Gen',
          price: 249,
          originalPrice: 279,
          image: '/images/airpods-pro.jpg',
          rating: 4.5,
          reviews: 5643,
          category: 'accessories',
          brand: 'Apple',
          inStock: true,
          discount: 11
        },
        {
          _id: '6',
          name: 'Samsung Galaxy S24 Ultra',
          price: 1199,
          originalPrice: 1299,
          image: '/images/samsung-s24.jpg',
          rating: 4.4,
          reviews: 1234,
          category: 'smartphones',
          brand: 'Samsung',
          inStock: true,
          isNew: true,
          discount: 8
        }
      ]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  // Filter products based on active filters
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Price filter
      if (product.price < filters.priceRange[0] || product.price > filters.priceRange[1]) {
        return false;
      }
      
      // Brand filter
      if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
        return false;
      }
      
      // Rating filter
      if (filters.ratings.length > 0 && !filters.ratings.some(rating => product.rating >= rating)) {
        return false;
      }
      
      // Availability filter
      if (filters.availability.includes('in-stock') && !product.inStock) {
        return false;
      }
      if (filters.availability.includes('on-sale') && !product.discount) {
        return false;
      }
      
      return true;
    });
  }, [products, filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setFilters({
      priceRange: [0, 10000],
      brands: [],
      ratings: [],
      availability: [],
      features: []
    });
    setCurrentPage(1);
  };

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Electronics', href: '/category/electronics' },
    ...(category && categories[category] ? [{ label: categories[category].name, href: `/category/${category}` }] : [])
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <Breadcrumb items={breadcrumbItems} className="mb-6" />

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {category ? categories[category]?.name || 'Products' : 'All Products'}
          </h1>
          <p className="text-gray-600">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
          </p>
        </div>

        <div className="flex gap-8">
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAllFilters}
                  className="text-primary hover:text-primary-dark"
                >
                  Clear All
                </Button>
              </div>
              <ProductFilters
                categories={categoryFilters}
                brands={brandFilters}
                priceRange={priceRange}
                selectedFilters={selectedFilters}
                onFilterChange={handleFilterChange}
                onClearAll={() => {
                  setFilters({
                    priceRange: [0, 10000],
                    brands: [],
                    ratings: [],
                    availability: [],
                    features: []
                  });
                }}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 p-4 bg-white rounded-lg shadow-sm">
              <div className="flex items-center gap-4">
                {/* Mobile Filter Toggle */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(true)}
                  className="lg:hidden flex items-center gap-2"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </Button>

                {/* View Mode Toggle */}
                <div className="flex items-center bg-gray-100 rounded-lg p-1">
                  <Button
                    variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="flex items-center gap-2 px-3 py-2"
                  >
                    <Grid className="w-4 h-4" />
                    Grid
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="flex items-center gap-2 px-3 py-2"
                  >
                    <List className="w-4 h-4" />
                    List
                  </Button>
                </div>
              </div>

              {/* Sort Dropdown */}
              <Dropdown
                trigger={
                  <Button variant="outline" className="flex items-center gap-2 min-w-[180px] justify-between">
                    Sort by: {sortOptions.find(opt => opt.value === sortBy)?.label}
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                }
                content={
                  <div className="py-2">
                    {sortOptions.map(option => (
                      <button
                        key={option.value}
                        onClick={() => setSortBy(option.value)}
                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                          sortBy === option.value ? 'text-primary font-medium' : 'text-gray-700'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                }
              />
            </div>

            {/* Active Filters */}
            {(filters.brands.length > 0 || 
              filters.ratings.length > 0 || 
              filters.availability.length > 0 ||
              filters.priceRange[0] > 0 ||
              filters.priceRange[1] < 10000) && (
              <div className="mb-6 p-4 bg-white rounded-lg shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-gray-900">Active Filters</h4>
                  <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                    Clear All
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {filters.brands.map(brand => (
                    <Badge
                      key={brand}
                      variant="secondary"
                      className="flex items-center gap-1 px-3 py-1"
                    >
                      Brand: {brand}
                      <X 
                        className="w-3 h-3 cursor-pointer" 
                        onClick={() => setFilters(prev => ({
                          ...prev,
                          brands: prev.brands.filter(b => b !== brand)
                        }))}
                      />
                    </Badge>
                  ))}
                  {filters.ratings.map(rating => (
                    <Badge
                      key={rating}
                      variant="secondary"
                      className="flex items-center gap-1 px-3 py-1"
                    >
                      {rating}+ Stars
                      <X 
                        className="w-3 h-3 cursor-pointer" 
                        onClick={() => setFilters(prev => ({
                          ...prev,
                          ratings: prev.ratings.filter(r => r !== rating)
                        }))}
                      />
                    </Badge>
                  ))}
                  {(filters.priceRange[0] > 0 || filters.priceRange[1] < 10000) && (
                    <Badge variant="secondary" className="flex items-center gap-1 px-3 py-1">
                      ${filters.priceRange[0]} - ${filters.priceRange[1]}
                      <X 
                        className="w-3 h-3 cursor-pointer" 
                        onClick={() => setFilters(prev => ({
                          ...prev,
                          priceRange: [0, 10000]
                        }))}
                      />
                    </Badge>
                  )}
                </div>
              </div>
            )}

            {/* Products Grid/List */}
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Spinner size="lg" />
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your filters or search terms</p>
                <Button onClick={clearAllFilters}>Clear all filters</Button>
              </div>
            ) : (
              <div className={
                viewMode === 'grid' 
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                  : "space-y-4"
              }>
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    viewMode={viewMode}
                    onQuickView={() => setSelectedProduct(product)}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center mt-12 gap-2">
                <Button
                  variant="outline"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                >
                  Previous
                </Button>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <Button
                    key={page}
                    variant={currentPage === page ? 'primary' : 'outline'}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className="w-10 h-10"
                  >
                    {page}
                  </Button>
                ))}
                
                <Button
                  variant="outline"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      <Modal
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        title="Filters"
        className="lg:hidden"
      >
        <ProductFilters
          categories={categoryFilters}
          brands={brandFilters}
          priceRange={priceRange}
          selectedFilters={selectedFilters}
          onFilterChange={(newFilters) => {
            handleFilterChange(newFilters);
            setShowFilters(false);
          }}
          onClearAll={() => {
            setFilters({
              priceRange: [0, 10000],
              brands: [],
              ratings: [],
              availability: [],
              features: []
            });
            setShowFilters(false);
          }}
        />
      </Modal>

      {/* Product Quick View Modal */}
      {selectedProduct && (
        <ProductQuickView
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default ProductListPage;