import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { 
  Smartphone, 
  Laptop, 
  Headphones, 
  Camera, 
  Watch,
  Gamepad2,
  Monitor,
  Tablet,
  Speaker,
  Mouse,
  Keyboard,
  HardDrive,
  Cpu,
  MemoryStick,
  Battery,
  Cable,
  Star,
  TrendingUp,
  Zap,
  Tag
} from 'lucide-react';

const MegaMenu = ({ isOpen, onClose, categories }) => {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const categoryIcons = {
    smartphones: Smartphone,
    laptops: Laptop,
    audio: Headphones,
    cameras: Camera,
    wearables: Watch,
    gaming: Gamepad2,
    monitors: Monitor,
    tablets: Tablet,
    speakers: Speaker,
    accessories: Mouse,
    storage: HardDrive,
    components: Cpu
  };

  const featuredProducts = [
    {
      id: 1,
      name: 'iPhone 15 Pro Max',
      price: 1199,
      image: '/images/iphone-15-pro.jpg',
      badge: 'Best Seller'
    },
    {
      id: 2,
      name: 'MacBook Pro M3',
      price: 1999,
      image: '/images/macbook-pro-m3.jpg',
      badge: 'New'
    },
    {
      id: 3,
      name: 'AirPods Pro 2',
      price: 249,
      image: '/images/airpods-pro.jpg',
      badge: 'Popular'
    }
  ];

  return (
    <div 
      ref={menuRef}
      className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-gray-100 z-40"
    >
      <div className="container-custom py-8">
        <div className="grid grid-cols-12 gap-8">
          {/* Categories Section */}
          <div className="col-span-8">
            <div className="grid grid-cols-4 gap-6">
              {categories.map((category) => {
                const IconComponent = categoryIcons[category.slug] || Smartphone;
                return (
                  <div key={category.id} className="group p-4 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-primary-50 rounded-lg group-hover:bg-primary-100 transition-colors">
                        <IconComponent className="w-5 h-5 text-primary-600" />
                      </div>
                      <Link
                        to={`/shop?category=${category.slug}`}
                        className="font-semibold text-gray-900 hover:text-primary-600 transition-colors"
                        onClick={onClose}
                      >
                        {category.name}
                      </Link>
                    </div>
                      
                    <ul className="space-y-2">
                      {category.subcategories?.slice(0, 5).map((sub) => (
                        <li key={sub.id}>
                          <Link
                            to={`/shop?category=${category.slug}&subcategory=${sub.slug}`}
                            className="text-sm text-gray-600 hover:text-primary-600 transition-colors"
                            onClick={onClose}
                          >
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                      {category.subcategories?.length > 5 && (
                        <li>
                          <Link
                            to={`/shop?category=${category.slug}`}
                            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                            onClick={onClose}
                          >
                              View All ({category.subcategories.length})
                          </Link>
                        </li>
                      )}
                    </ul>
                  </div>
                );
              })}
            </div>
            
            {/* Special Sections */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-6 border-t border-gray-100">
              <Link
                to="/shop?featured=trending"
                className="flex items-center gap-3 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg hover:from-orange-100 hover:to-red-100 transition-all group"
                onClick={onClose}
              >
                <TrendingUp className="w-6 h-6 text-orange-600" />
                <div>
                  <h4 className="font-semibold text-gray-900 group-hover:text-orange-600">Trending Now</h4>
                  <p className="text-sm text-gray-600">Hot products this week</p>
                </div>
              </Link>
              
              <Link
                to="/shop?featured=deals"
                className="flex items-center gap-3 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg hover:from-green-100 hover:to-emerald-100 transition-all group"
                onClick={onClose}
              >
                <Tag className="w-6 h-6 text-green-600" />
                <div>
                  <h4 className="font-semibold text-gray-900 group-hover:text-green-600">Best Deals</h4>
                  <p className="text-sm text-gray-600">Up to 70% off</p>
                </div>
              </Link>
              
              <Link
                to="/shop?featured=new"
                className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg hover:from-blue-100 hover:to-indigo-100 transition-all group"
                onClick={onClose}
              >
                <Zap className="w-6 h-6 text-blue-600" />
                <div>
                  <h4 className="font-semibold text-gray-900 group-hover:text-blue-600">New Arrivals</h4>
                  <p className="text-sm text-gray-600">Latest products</p>
                </div>
              </Link>
            </div>
          </div>

          {/* Featured Products */}
          <div className="col-span-4">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Star className="w-4 h-4 text-yellow-500" />
              Featured Products
            </h3>
            
            <div className="space-y-4">
              {featuredProducts.map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                  onClick={onClose}
                >
                  <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs bg-primary-100 text-primary-600 px-2 py-1 rounded-full font-medium">
                        {product.badge}
                      </span>
                    </div>
                    <h4 className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors truncate">
                      {product.name}
                    </h4>
                    <p className="text-lg font-semibold text-primary-600">
                      ${product.price.toLocaleString()}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            
            <Link
              to="/shop?featured=all"
              className="block mt-6 text-center py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
              onClick={onClose}
            >
              View All Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;