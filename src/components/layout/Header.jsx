import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  MagnifyingGlassIcon, 
  ShoppingCartIcon, 
  HeartIcon, 
  UserIcon,
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline';
import { Search, Menu, X } from 'lucide-react';
import { logoutUser } from '../../store/slices/authSlice';
import { toggleCartDrawer } from '../../store/slices/cartSlice';
import MegaMenu from './MegaMenu';
import AdvancedSearch from './AdvancedSearch';
import CartSidebar from './CartSidebar';
import NotificationSystem from '../NotificationSystem';
import { useResponsive, TouchButton, getMobileMenuClasses } from '../../utils/responsive.jsx';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isAdvancedSearchOpen, setIsAdvancedSearchOpen] = useState(false);
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { itemCount } = useSelector((state) => state.cart);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);

  // Mock categories data
  const categories = [
    {
      id: 1,
      name: 'Smartphones',
      slug: 'smartphones',
      subcategories: [
        { id: 1, name: 'iPhone', slug: 'iphone' },
        { id: 2, name: 'Samsung Galaxy', slug: 'samsung-galaxy' },
        { id: 3, name: 'Google Pixel', slug: 'google-pixel' },
        { id: 4, name: 'OnePlus', slug: 'oneplus' },
        { id: 5, name: 'Xiaomi', slug: 'xiaomi' },
        { id: 6, name: 'Cases & Accessories', slug: 'phone-accessories' }
      ]
    },
    {
      id: 2,
      name: 'Laptops',
      slug: 'laptops',
      subcategories: [
        { id: 7, name: 'MacBook', slug: 'macbook' },
        { id: 8, name: 'Gaming Laptops', slug: 'gaming-laptops' },
        { id: 9, name: 'Business Laptops', slug: 'business-laptops' },
        { id: 10, name: 'Ultrabooks', slug: 'ultrabooks' },
        { id: 11, name: 'Laptop Accessories', slug: 'laptop-accessories' }
      ]
    },
    {
      id: 3,
      name: 'Audio',
      slug: 'audio',
      subcategories: [
        { id: 12, name: 'Headphones', slug: 'headphones' },
        { id: 13, name: 'Earbuds', slug: 'earbuds' },
        { id: 14, name: 'Speakers', slug: 'speakers' },
        { id: 15, name: 'Soundbars', slug: 'soundbars' },
        { id: 16, name: 'Audio Accessories', slug: 'audio-accessories' }
      ]
    },
    {
      id: 4,
      name: 'Cameras',
      slug: 'cameras',
      subcategories: [
        { id: 17, name: 'DSLR Cameras', slug: 'dslr-cameras' },
        { id: 18, name: 'Mirrorless', slug: 'mirrorless' },
        { id: 19, name: 'Action Cameras', slug: 'action-cameras' },
        { id: 20, name: 'Lenses', slug: 'camera-lenses' },
        { id: 21, name: 'Camera Accessories', slug: 'camera-accessories' }
      ]
    },
    {
      id: 5,
      name: 'Wearables',
      slug: 'wearables',
      subcategories: [
        { id: 22, name: 'Apple Watch', slug: 'apple-watch' },
        { id: 23, name: 'Samsung Galaxy Watch', slug: 'samsung-watch' },
        { id: 24, name: 'Fitness Trackers', slug: 'fitness-trackers' },
        { id: 25, name: 'Smart Rings', slug: 'smart-rings' }
      ]
    },
    {
      id: 6,
      name: 'Gaming',
      slug: 'gaming',
      subcategories: [
        { id: 26, name: 'Gaming Consoles', slug: 'gaming-consoles' },
        { id: 27, name: 'Gaming PCs', slug: 'gaming-pcs' },
        { id: 28, name: 'Controllers', slug: 'controllers' },
        { id: 29, name: 'Gaming Monitors', slug: 'gaming-monitors' },
        { id: 30, name: 'Gaming Accessories', slug: 'gaming-accessories' }
      ]
    },
    {
      id: 7,
      name: 'Accessories',
      slug: 'accessories',
      subcategories: [
        { id: 31, name: 'Cables & Adapters', slug: 'cables-adapters' },
        { id: 32, name: 'Chargers', slug: 'chargers' },
        { id: 33, name: 'Power Banks', slug: 'power-banks' },
        { id: 34, name: 'Mounts & Stands', slug: 'mounts-stands' },
        { id: 35, name: 'Storage', slug: 'storage' }
      ]
    },
    {
      id: 8,
      name: 'Components',
      slug: 'components',
      subcategories: [
        { id: 36, name: 'Graphics Cards', slug: 'graphics-cards' },
        { id: 37, name: 'Processors', slug: 'processors' },
        { id: 38, name: 'Memory (RAM)', slug: 'memory' },
        { id: 39, name: 'Motherboards', slug: 'motherboards' },
        { id: 40, name: 'Storage Drives', slug: 'storage-drives' }
      ]
    }
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    setIsUserMenuOpen(false);
    navigate('/');
  };

  const toggleCartDrawerHandler = () => {
    dispatch(toggleCartDrawer());
  };

  const handleAdvancedSearchOpen = () => {
    navigate('/search');
  };

  const handleMegaMenuToggle = () => {
    setIsMegaMenuOpen(!isMegaMenuOpen);
    setIsUserMenuOpen(false);
  };

  // Close mobile menu when screen size changes
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.mega-menu-trigger') && !event.target.closest('.mega-menu')) {
        setIsMegaMenuOpen(false);
      }
      if (!event.target.closest('.user-menu-trigger') && !event.target.closest('.user-menu')) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Ctrl+K or Cmd+K to open search
      if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        setIsAdvancedSearchOpen(true);
      }
      // Escape to close menus
      if (event.key === 'Escape') {
        setIsMegaMenuOpen(false);
        setIsUserMenuOpen(false);
        setIsAdvancedSearchOpen(false);
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center">
              <Link 
                to="/" 
                className="text-2xl lg:text-3xl font-bold text-gray-900 hover:text-primary-600 transition-colors"
              >
                Elecxo
              </Link>
            </div>

            {/* Advanced Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="w-full relative">
                <button
                  onClick={handleAdvancedSearchOpen}
                  className="w-full flex items-center px-4 py-3 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors text-left"
                >
                  <Search className="w-5 h-5 text-gray-400 mr-3" />
                  <span className="text-gray-500 flex-1">Search for products, brands, categories...</span>
                  <kbd className="hidden sm:inline-block px-2 py-1 text-xs text-gray-500 bg-white border border-gray-200 rounded">
                    Ctrl K
                  </kbd>
                </button>
              </div>
            </div>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center space-x-6">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors px-2 py-1"
            >
              Home
            </Link>
            
            {/* Categories Mega Menu Trigger */}
            <div className="relative mega-menu-trigger">
              <button
                onClick={handleMegaMenuToggle}
                className="flex items-center gap-1 text-gray-700 hover:text-primary-600 font-medium transition-colors px-2 py-1"
              >
                Categories
                <ChevronDownIcon className={`w-4 h-4 transition-transform ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <Link 
              to="/shop?featured=deals" 
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors px-2 py-1"
            >
              Deals
            </Link>
            <Link 
              to="/shop?featured=new" 
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors px-2 py-1"
            >
              New Arrivals
            </Link>
            <Link 
              to="/about" 
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors px-2 py-1"
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors px-2 py-1"
            >
              Contact
            </Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-2">
            {/* Search Icon - Mobile */}
            <button 
              className="md:hidden p-2 text-gray-600 hover:text-primary-600"
              onClick={handleAdvancedSearchOpen}
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="relative p-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <HeartIcon className="h-6 w-6" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Shopping Cart */}
            <button
              onClick={toggleCartDrawerHandler}
              className="relative p-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              <ShoppingCartIcon className="h-6 w-6" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Notifications */}
            {isAuthenticated && <NotificationSystem />}

            {/* User Menu - PROFILE ICON AT THE END */}
            <div className="relative user-menu-trigger">
              {isAuthenticated ? (
                <div>
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center space-x-2 p-2 text-gray-600 hover:text-primary-600 rounded-lg transition-colors"
                  >
                    <UserIcon className="h-6 w-6" />
                    <span className="hidden sm:block text-sm font-medium">
                      {user?.firstName}
                    </span>
                    <ChevronDownIcon className={`hidden sm:block w-3 h-3 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {/* User Dropdown */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 z-50 user-menu">
                      <div className="py-1">
                        <Link
                          to="/account"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          My Account
                        </Link>
                        <Link
                          to="/account/orders"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          My Orders
                        </Link>
                        <Link
                          to="/wishlist"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          My Wishlist
                        </Link>
                        <Link
                          to="/account/addresses"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          Addresses
                        </Link>
                        <Link
                          to="/wishlist-enhanced"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          Enhanced Wishlist
                        </Link>
                        <Link
                          to="/community"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          Community
                        </Link>
                        <Link
                          to="/account/preferences"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          Settings
                        </Link>
                        {user?.role === 'admin' && (
                          <Link
                            to="/admin"
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            Admin Dashboard
                          </Link>
                        )}
                        <hr className="my-1" />
                        <button
                          onClick={handleLogout}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                        >
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="p-2 text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <UserIcon className="h-6 w-6" />
                </Link>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-primary-600 transition-colors"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mega Menu */}
        <div className="relative mega-menu">
          <MegaMenu 
            isOpen={isMegaMenuOpen} 
            onClose={() => setIsMegaMenuOpen(false)}
            categories={categories}
          />
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            {/* Mobile Search Button */}
            <div className="mb-4 px-4">
              <button
                onClick={handleAdvancedSearchOpen}
                className="w-full flex items-center px-4 py-3 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors text-left"
              >
                <Search className="w-5 h-5 text-gray-400 mr-3" />
                <span className="text-gray-500">Search products...</span>
              </button>
            </div>

            {/* Mobile Menu Links */}
            <nav className="flex flex-col space-y-1 px-4">
              <Link
                to="/"
                className="py-3 text-gray-700 hover:text-primary-600 font-medium transition-colors border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              
              {/* Categories in Mobile */}
              <div className="py-2">
                <button
                  onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                  className="w-full flex items-center justify-between py-2 text-gray-700 hover:text-primary-600 font-medium transition-colors"
                >
                  Categories
                  <ChevronDownIcon className={`w-4 h-4 transition-transform ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isMegaMenuOpen && (
                  <div className="pl-4 mt-2 space-y-1">
                    {categories.slice(0, 6).map((category) => (
                      <Link
                        key={category.id}
                        to={`/shop?category=${category.slug}`}
                        className="block py-2 text-sm text-gray-600 hover:text-primary-600 transition-colors"
                        onClick={() => {
                          setIsMenuOpen(false);
                          setIsMegaMenuOpen(false);
                        }}
                      >
                        {category.name}
                      </Link>
                    ))}
                    <Link
                      to="/shop"
                      className="block py-2 text-sm text-primary-600 hover:text-primary-700 font-medium"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsMegaMenuOpen(false);
                      }}
                    >
                      View All Categories →
                    </Link>
                  </div>
                )}
              </div>
              
              <Link
                to="/shop?featured=deals"
                className="py-3 text-gray-700 hover:text-primary-600 font-medium transition-colors border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                Deals
              </Link>
              <Link
                to="/shop?featured=new"
                className="py-3 text-gray-700 hover:text-primary-600 font-medium transition-colors border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                New Arrivals
              </Link>
              <Link
                to="/about"
                className="py-3 text-gray-700 hover:text-primary-600 font-medium transition-colors border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                to="/contact"
                className="py-3 text-gray-700 hover:text-primary-600 font-medium transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </nav>
          </div>
        )}
      </div>
      </header>

      {/* Advanced Search Modal */}
      <AdvancedSearch 
        isOpen={isAdvancedSearchOpen} 
        onClose={() => setIsAdvancedSearchOpen(false)} 
      />

      {/* Cart Sidebar */}
      <CartSidebar />
    </>
  );
};

export default Header;