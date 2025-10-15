import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  HomeIcon,
  MagnifyingGlassIcon,
  HeartIcon,
  ShoppingCartIcon,
  UserIcon,
  Squares2X2Icon,
  ChatBubbleLeftIcon,
  BellIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';
import {
  HomeIcon as HomeSolidIcon,
  MagnifyingGlassIcon as SearchSolidIcon,
  HeartIcon as HeartSolidIcon,
  ShoppingCartIcon as CartSolidIcon,
  UserIcon as UserSolidIcon
} from '@heroicons/react/24/solid';
import { useSelector } from 'react-redux';
import { useResponsive } from '../utils/responsive';

const MobileBottomNavigation = () => {
  const { isMobile } = useResponsive();
  const location = useLocation();
  const { itemCount } = useSelector((state) => state.cart);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);
  const { isAuthenticated } = useSelector((state) => state.auth);

  if (!isMobile) return null;

  const navItems = [
    {
      key: 'home',
      label: 'Home',
      icon: HomeIcon,
      solidIcon: HomeSolidIcon,
      path: '/',
      badge: null
    },
    {
      key: 'search',
      label: 'Search',
      icon: MagnifyingGlassIcon,
      solidIcon: SearchSolidIcon,
      path: '/search',
      badge: null
    },
    {
      key: 'wishlist',
      label: 'Wishlist',
      icon: HeartIcon,
      solidIcon: HeartSolidIcon,
      path: '/wishlist',
      badge: wishlistItems?.length > 0 ? wishlistItems.length : null
    },
    {
      key: 'cart',
      label: 'Cart',
      icon: ShoppingCartIcon,
      solidIcon: CartSolidIcon,
      path: '/cart',
      badge: itemCount > 0 ? itemCount : null
    },
    {
      key: 'account',
      label: 'Account',
      icon: UserIcon,
      solidIcon: UserSolidIcon,
      path: isAuthenticated ? '/account' : '/login',
      badge: null
    }
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 safe-area-bottom">
      <nav className="flex items-center justify-around py-2 px-4">
        {navItems.map((item) => {
          const Icon = isActive(item.path) ? item.solidIcon : item.icon;
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.key}
              to={item.path}
              className={`relative flex flex-col items-center justify-center py-2 px-3 min-w-0 flex-1 ${
                active
                  ? 'text-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="relative">
                <Icon className="h-6 w-6" />
                {item.badge && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                    {item.badge > 99 ? '99+' : item.badge}
                  </span>
                )}
              </div>
              <span className={`text-xs mt-1 font-medium truncate ${
                active ? 'text-blue-600' : 'text-gray-600'
              }`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

const MobileTopBar = () => {
  const { isMobile } = useResponsive();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  
  if (!isMobile) return null;

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'TechStore';
    if (path.startsWith('/search')) return 'Search';
    if (path.startsWith('/wishlist')) return 'Wishlist';
    if (path.startsWith('/cart')) return 'Cart';
    if (path.startsWith('/account')) return 'Account';
    if (path.startsWith('/community')) return 'Community';
    if (path.startsWith('/product/')) return 'Product';
    if (path.startsWith('/category/')) return 'Category';
    return 'TechStore';
  };

  const showBackButton = location.pathname !== '/' && 
                         !location.pathname.startsWith('/search') &&
                         !location.pathname.startsWith('/wishlist') &&
                         !location.pathname.startsWith('/cart') &&
                         !location.pathname.startsWith('/account');

  return (
    <div className="sticky top-0 bg-white border-b border-gray-200 z-30 safe-area-top">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center space-x-3">
          {showBackButton ? (
            <button 
              onClick={() => window.history.back()}
              className="p-2 -ml-2 text-gray-600 hover:text-gray-900"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          ) : (
            <div className="w-6" /> // Spacer
          )}
          <h1 className="text-lg font-semibold text-gray-900 truncate">
            {getPageTitle()}
          </h1>
        </div>

        <div className="flex items-center space-x-2">
          {/* Notifications */}
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-gray-600 hover:text-gray-900"
          >
            <BellIcon className="h-6 w-6" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-medium">
              3
            </span>
          </button>

          {/* Menu */}
          <Link
            to="/account/preferences"
            className="p-2 text-gray-600 hover:text-gray-900"
          >
            <Cog6ToothIcon className="h-6 w-6" />
          </Link>
        </div>
      </div>
    </div>
  );
};

const MobileSearchBar = () => {
  const { isMobile } = useResponsive();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');

  if (!isMobile || location.pathname === '/search') return null;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <div className="sticky top-16 bg-white border-b border-gray-200 z-20">
      <div className="px-4 py-3">
        <form onSubmit={handleSearchSubmit}>
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

const MobileQuickActions = () => {
  const { isMobile } = useResponsive();
  const location = useLocation();
  
  if (!isMobile || location.pathname === '/') return null;

  const quickActions = [
    {
      key: 'categories',
      label: 'Categories',
      icon: Squares2X2Icon,
      path: '/categories'
    },
    {
      key: 'deals',
      label: 'Deals',
      icon: HomeIcon,
      path: '/deals'
    },
    {
      key: 'community',
      label: 'Community',
      icon: ChatBubbleLeftIcon,
      path: '/community'
    }
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="flex items-center justify-around py-3 px-4">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.key}
              to={action.path}
              className="flex flex-col items-center space-y-1 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Icon className="h-6 w-6" />
              <span className="text-xs font-medium">{action.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

// Spacer component to prevent content from being hidden behind bottom navigation
const MobileBottomSpacer = () => {
  const { isMobile } = useResponsive();
  
  if (!isMobile) return null;
  
  return <div className="h-20" />; // Height of bottom navigation + safe area
};

export {
  MobileBottomNavigation,
  MobileTopBar,
  MobileSearchBar,
  MobileQuickActions,
  MobileBottomSpacer
};

export default MobileBottomNavigation;