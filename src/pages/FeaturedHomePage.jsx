import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ShoppingCartIcon, StarIcon, HeartIcon } from '@heroicons/react/24/outline';
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import { toast } from 'react-hot-toast';

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await fetch('/api/products?limit=4&isFeatured=true');
      const data = await response.json();
      
      if (data.success) {
        setProducts(data.data.products);
      } else {
        throw new Error(data.message || 'Failed to fetch products');
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(err.message);
      toast.error('Failed to load featured products');
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <StarIconSolid key={i} className="w-4 h-4 text-yellow-400" />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <div key={i} className="relative">
            <StarIcon className="w-4 h-4 text-gray-300" />
            <div className="absolute inset-0 w-1/2 overflow-hidden">
              <StarIconSolid className="w-4 h-4 text-yellow-400" />
            </div>
          </div>
        );
      } else {
        stars.push(
          <StarIcon key={i} className="w-4 h-4 text-gray-300" />
        );
      }
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, index) => (
          <div key={index} className="animate-pulse">
            <div className="aspect-square bg-gray-300 rounded-lg mb-4"></div>
            <div className="h-4 bg-gray-300 rounded mb-2"></div>
            <div className="h-4 bg-gray-300 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">Failed to load featured products</p>
        <button 
          onClick={fetchFeaturedProducts}
          className="btn btn-primary"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <div key={product._id} className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100">
          <div className="relative aspect-square overflow-hidden rounded-t-xl">
            <img
              src={product.images?.[0]?.url || '/placeholder-image.jpg'}
              alt={product.images?.[0]?.alt || product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            
            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-2">
              {product.salePrice < product.basePrice && (
                <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-medium">
                  Sale
                </span>
              )}
              {product.isFeatured && (
                <span className="bg-primary-500 text-white px-2 py-1 rounded-md text-xs font-medium">
                  Featured
                </span>
              )}
            </div>

            {/* Action buttons */}
            <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
                <HeartIcon className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            {/* Quick add to cart */}
            <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2 hover:bg-primary-700 transition-colors">
                <ShoppingCartIcon className="w-4 h-4" />
                Add to Cart
              </button>
            </div>
          </div>

          <div className="p-4">
            <div className="mb-2">
              <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                <Link to={`/products/${product.slug || product._id}`}>
                  {product.name}
                </Link>
              </h3>
              <p className="text-sm text-gray-600 mb-2">{product.brand}</p>
            </div>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-1 mb-2">
                <div className="flex items-center">
                  {renderStars(product.rating.average || 0)}
                </div>
                <span className="text-sm text-gray-600">
                  ({product.rating.count || 0})
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-gray-900">
                ${product.salePrice || product.basePrice}
              </span>
              {product.salePrice && product.salePrice < product.basePrice && (
                <span className="text-sm text-gray-500 line-through">
                  ${product.basePrice}
                </span>
              )}
            </div>

            {/* Stock status */}
            <div className="mt-2">
              {product.stock > 0 ? (
                <span className="text-xs text-green-600 font-medium">
                  {product.stock < 10 ? `Only ${product.stock} left` : 'In Stock'}
                </span>
              ) : (
                <span className="text-xs text-red-600 font-medium">
                  Out of Stock
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Elecxo - Premium Electronics Store</title>
        <meta name="description" content="Discover the latest electronics, gadgets, and tech accessories at Elecxo. Shop premium products with fast delivery and excellent customer service." />
      </Helmet>
      
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-primary-600 to-primary-700 text-white">
          <div className="container-custom">
            <div className="py-20 lg:py-32">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                      Premium Electronics
                      <span className="block text-yellow-400">Just For You</span>
                    </h1>
                    <p className="text-xl lg:text-2xl text-primary-100">
                      Discover cutting-edge technology with personalized recommendations powered by AI
                    </p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link to="/shop" className="btn btn-lg bg-white text-primary-600 hover:bg-gray-100">
                      Shop Now
                    </Link>
                    <Link to="/categories" className="btn btn-lg btn-outline border-white text-white hover:bg-white hover:text-primary-600">
                      Explore Categories
                    </Link>
                  </div>
                  
                  <div className="flex items-center space-x-8 pt-8">
                    <div className="text-center">
                      <div className="text-2xl lg:text-3xl font-bold">50K+</div>
                      <div className="text-primary-200">Happy Customers</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl lg:text-3xl font-bold">10K+</div>
                      <div className="text-primary-200">Products</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl lg:text-3xl font-bold">24/7</div>
                      <div className="text-primary-200">Support</div>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="aspect-square bg-white/10 rounded-2xl backdrop-blur-sm p-8 flex items-center justify-center">
                    <div className="text-6xl">📱💻🎧</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Products Section */}
        <section className="py-16 bg-gray-50">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Featured Products
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover our hand-picked selection of the latest and greatest tech products
              </p>
            </div>
            
            <FeaturedProducts />
            
            <div className="text-center mt-12">
              <Link to="/shop" className="btn btn-primary btn-lg">
                View All Products
              </Link>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Shop by Category
              </h2>
              <p className="text-lg text-gray-600">
                Find exactly what you're looking for
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {[
                { name: 'Smartphones', icon: '📱', count: 150 },
                { name: 'Laptops', icon: '💻', count: 80 },
                { name: 'Audio', icon: '🎧', count: 120 },
                { name: 'Tablets', icon: '📋', count: 45 },
                { name: 'TVs & Displays', icon: '📺', count: 60 }
              ].map((category) => (
                <Link
                  key={category.name}
                  to={`/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="group bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-primary-200"
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {category.count} products
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-primary-50">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🚚</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">Free Shipping</h3>
                <p className="text-gray-600">Free delivery on orders over $99</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🔒</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">Secure Payment</h3>
                <p className="text-gray-600">100% secure payment processing</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🎧</span>
                </div>
                <h3 className="font-semibold text-lg mb-2">24/7 Support</h3>
                <p className="text-gray-600">Round-the-clock customer support</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomePage;