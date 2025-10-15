import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  ShoppingBagIcon,
  HomeIcon,
  HeartIcon,
  PlayIcon,
  BeakerIcon,
  TruckIcon
} from '@heroicons/react/24/outline';

const Categories = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock categories data
  useEffect(() => {
    const mockCategories = [
      {
        id: 'electronics',
        name: 'Electronics',
        description: 'Latest gadgets and electronic devices',
        icon: DevicePhoneMobileIcon,
        image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600',
        productCount: 1250,
        featured: true,
        subcategories: [
          { id: 'smartphones', name: 'Smartphones', count: 450 },
          { id: 'laptops', name: 'Laptops & Computers', count: 320 },
          { id: 'tablets', name: 'Tablets', count: 180 },
          { id: 'audio', name: 'Audio & Headphones', count: 220 },
          { id: 'gaming', name: 'Gaming', count: 80 }
        ],
        popularBrands: ['Apple', 'Samsung', 'Sony', 'Dell', 'HP']
      },
      {
        id: 'clothing',
        name: 'Clothing & Fashion',
        description: 'Trendy clothing and fashion accessories',
        icon: ShoppingBagIcon,
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600',
        productCount: 2100,
        featured: true,
        subcategories: [
          { id: 'mens-clothing', name: "Men's Clothing", count: 680 },
          { id: 'womens-clothing', name: "Women's Clothing", count: 850 },
          { id: 'shoes', name: 'Shoes', count: 420 },
          { id: 'accessories', name: 'Accessories', count: 150 }
        ],
        popularBrands: ['Nike', 'Adidas', 'Levi\'s', 'H&M', 'Zara']
      },
      {
        id: 'home',
        name: 'Home & Garden',
        description: 'Everything for your home and garden',
        icon: HomeIcon,
        image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600',
        productCount: 890,
        featured: false,
        subcategories: [
          { id: 'furniture', name: 'Furniture', count: 320 },
          { id: 'kitchen', name: 'Kitchen & Dining', count: 210 },
          { id: 'bedding', name: 'Bedding & Bath', count: 180 },
          { id: 'decor', name: 'Home Decor', count: 130 },
          { id: 'garden', name: 'Garden & Outdoor', count: 50 }
        ],
        popularBrands: ['IKEA', 'Ashley', 'Wayfair', 'West Elm', 'Pottery Barn']
      },
      {
        id: 'sports',
        name: 'Sports & Outdoors',
        description: 'Gear for active lifestyle and outdoor adventures',
        icon: HeartIcon,
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600',
        productCount: 650,
        featured: true,
        subcategories: [
          { id: 'fitness', name: 'Fitness & Exercise', count: 180 },
          { id: 'outdoor', name: 'Outdoor Recreation', count: 150 },
          { id: 'team-sports', name: 'Team Sports', count: 120 },
          { id: 'water-sports', name: 'Water Sports', count: 100 },
          { id: 'winter-sports', name: 'Winter Sports', count: 100 }
        ],
        popularBrands: ['Nike', 'Adidas', 'Under Armour', 'Patagonia', 'The North Face']
      },
      {
        id: 'books',
        name: 'Books & Media',
        description: 'Books, movies, music and educational content',
        icon: PlayIcon,
        image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600',
        productCount: 780,
        featured: false,
        subcategories: [
          { id: 'fiction', name: 'Fiction', count: 220 },
          { id: 'non-fiction', name: 'Non-Fiction', count: 180 },
          { id: 'educational', name: 'Educational', count: 150 },
          { id: 'comics', name: 'Comics & Graphic Novels', count: 130 },
          { id: 'magazines', name: 'Magazines', count: 100 }
        ],
        popularBrands: ['Penguin Random House', 'HarperCollins', 'Simon & Schuster', 'Macmillan']
      },
      {
        id: 'toys',
        name: 'Toys & Games',
        description: 'Fun toys and games for all ages',
        icon: PlayIcon,
        image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600',
        productCount: 450,
        featured: false,
        subcategories: [
          { id: 'educational', name: 'Educational Toys', count: 120 },
          { id: 'action-figures', name: 'Action Figures', count: 100 },
          { id: 'board-games', name: 'Board Games', count: 80 },
          { id: 'outdoor-toys', name: 'Outdoor Toys', count: 90 },
          { id: 'electronic-toys', name: 'Electronic Toys', count: 60 }
        ],
        popularBrands: ['LEGO', 'Mattel', 'Hasbro', 'Fisher-Price', 'Playmobil']
      },
      {
        id: 'health',
        name: 'Health & Beauty',
        description: 'Health, wellness and beauty products',
        icon: BeakerIcon,
        image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600',
        productCount: 920,
        featured: true,
        subcategories: [
          { id: 'skincare', name: 'Skincare', count: 280 },
          { id: 'makeup', name: 'Makeup & Cosmetics', count: 250 },
          { id: 'supplements', name: 'Health Supplements', count: 180 },
          { id: 'personal-care', name: 'Personal Care', count: 160 },
          { id: 'medical', name: 'Medical Supplies', count: 50 }
        ],
        popularBrands: ['L\'Oréal', 'Neutrogena', 'Olay', 'Maybelline', 'Clinique']
      },
      {
        id: 'automotive',
        name: 'Automotive',
        description: 'Car parts, accessories and automotive tools',
        icon: TruckIcon,
        image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600',
        productCount: 340,
        featured: false,
        subcategories: [
          { id: 'parts', name: 'Car Parts', count: 150 },
          { id: 'accessories', name: 'Car Accessories', count: 100 },
          { id: 'tools', name: 'Automotive Tools', count: 60 },
          { id: 'maintenance', name: 'Maintenance', count: 30 }
        ],
        popularBrands: ['Bosch', 'Castrol', 'Michelin', 'Goodyear', 'ACDelco']
      }
    ];

    setTimeout(() => {
      setCategories(mockCategories);
      setLoading(false);
    }, 1000);
  }, []);

  const featuredCategories = categories.filter(cat => cat.featured);
  const allCategories = categories;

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
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover thousands of products across our diverse categories. 
            Find exactly what you're looking for with our organized shopping experience.
          </p>
        </div>

        {/* Featured Categories */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Featured Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCategories.map((category) => (
              <Link
                key={category.id}
                to={`/products?category=${category.id}`}
                className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-center space-x-2 mb-2">
                    <category.icon className="h-6 w-6" />
                    <h3 className="text-xl font-semibold">{category.name}</h3>
                  </div>
                  <p className="text-sm text-gray-200 mb-2">{category.description}</p>
                  <p className="text-xs text-gray-300">{category.productCount} products</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* All Categories */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">All Categories</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {allCategories.map((category) => (
              <div
                key={category.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex">
                  {/* Category Image */}
                  <div className="w-1/3 relative">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover rounded-l-lg"
                    />
                    {category.featured && (
                      <div className="absolute top-2 left-2">
                        <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full font-semibold">
                          Featured
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Category Info */}
                  <div className="w-2/3 p-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <category.icon className="h-8 w-8 text-blue-600" />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">
                          {category.name}
                        </h3>
                        <p className="text-sm text-gray-600">{category.productCount} products</p>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4">{category.description}</p>

                    {/* Subcategories */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Popular Subcategories:</h4>
                      <div className="flex flex-wrap gap-2">
                        {category.subcategories.slice(0, 3).map((sub) => (
                          <Link
                            key={sub.id}
                            to={`/products?category=${category.id}&subcategory=${sub.id}`}
                            className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200"
                          >
                            {sub.name} ({sub.count})
                          </Link>
                        ))}
                        {category.subcategories.length > 3 && (
                          <span className="text-xs text-gray-500 px-2 py-1">
                            +{category.subcategories.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Popular Brands */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Popular Brands:</h4>
                      <div className="flex flex-wrap gap-1">
                        {category.popularBrands.slice(0, 4).map((brand) => (
                          <span
                            key={brand}
                            className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded"
                          >
                            {brand}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Shop Button */}
                    <Link
                      to={`/products?category=${category.id}`}
                      className="inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 text-sm font-medium"
                    >
                      Shop {category.name}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-16 bg-gradient-to-r from-blue-600 to-purple-700 rounded-lg p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Can't Find What You're Looking For?</h2>
          <p className="text-lg mb-6 opacity-90">
            Browse all our products or use our advanced search to find exactly what you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="bg-white text-blue-600 px-6 py-3 rounded-md font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Browse All Products
            </Link>
            <Link
              to="/search"
              className="border-2 border-white text-white px-6 py-3 rounded-md font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200"
            >
              Advanced Search
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Categories;