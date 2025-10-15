import { useState, useEffect, useCallback, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAVIGATION_CONSTANTS, navigationUtils } from '../utils/navigation';

/**
 * Custom hook for managing navigation state and interactions
 * Provides centralized navigation logic for header, menus, and search
 */
export const useNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Menu states
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  
  // Refs for click outside detection
  const megaMenuRef = useRef(null);
  const userMenuRef = useRef(null);
  const searchRef = useRef(null);

  // Load recent searches from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('recentSearches');
    if (stored) {
      try {
        setRecentSearches(JSON.parse(stored));
      } catch (error) {
        console.error('Error loading recent searches:', error);
      }
    }
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMegaMenuOpen(false);
    setIsUserMenuOpen(false);
    setIsSearchOpen(false);
  }, [location.pathname]);

  // Close mobile menu on screen size change
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle clicks outside menus
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target)) {
        setIsMegaMenuOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Ctrl/Cmd + K for search
      if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
        event.preventDefault();
        setIsSearchOpen(true);
      }
      
      // Escape to close menus
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsMegaMenuOpen(false);
        setIsUserMenuOpen(false);
        setIsSearchOpen(false);
      }
      
      // Enter in search
      if (event.key === 'Enter' && isSearchOpen && searchQuery.trim()) {
        handleSearch(searchQuery);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, searchQuery]);

  // Search with debouncing
  useEffect(() => {
    if (searchQuery.length > 2) {
      const timeoutId = setTimeout(() => {
        performSearch(searchQuery);
      }, 300);
      return () => clearTimeout(timeoutId);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }
  }, [searchQuery]);

  // Mock search function (replace with actual API call)
  const performSearch = useCallback(async (query) => {
    setIsSearching(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 200));
      
      // Mock search results
      const mockResults = [
        {
          type: 'product',
          id: 1,
          title: 'iPhone 15 Pro Max',
          category: 'Smartphones',
          price: 1199,
          image: '/images/iphone-15-pro.jpg'
        },
        {
          type: 'product',
          id: 2,
          title: 'MacBook Pro M3',
          category: 'Laptops',
          price: 1999,
          image: '/images/macbook-pro.jpg'
        },
        {
          type: 'category',
          title: 'Smartphones',
          count: 245,
          slug: 'smartphones'
        },
        {
          type: 'brand',
          title: 'Apple Products',
          count: 156,
          slug: 'apple'
        }
      ].filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase())
      );
      
      setSearchResults(mockResults);
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  }, []);

  // Navigation handlers
  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev);
    setIsMegaMenuOpen(false);
    setIsUserMenuOpen(false);
  }, []);

  const toggleMegaMenu = useCallback(() => {
    setIsMegaMenuOpen(prev => !prev);
    setIsUserMenuOpen(false);
  }, []);

  const toggleUserMenu = useCallback(() => {
    setIsUserMenuOpen(prev => !prev);
    setIsMegaMenuOpen(false);
  }, []);

  const openSearch = useCallback(() => {
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => {
    setIsSearchOpen(false);
    setSearchQuery('');
    setSearchResults([]);
  }, []);

  const closeAllMenus = useCallback(() => {
    setIsMobileMenuOpen(false);
    setIsMegaMenuOpen(false);
    setIsUserMenuOpen(false);
    setIsSearchOpen(false);
  }, []);

  // Search handlers
  const handleSearch = useCallback((query) => {
    if (query.trim()) {
      // Add to recent searches
      const newRecentSearches = [
        query,
        ...recentSearches.filter(item => item !== query)
      ].slice(0, 5);
      
      setRecentSearches(newRecentSearches);
      localStorage.setItem('recentSearches', JSON.stringify(newRecentSearches));
      
      // Navigate to search results
      navigate(`/shop?search=${navigationUtils.formatSearchQuery(query)}`);
      closeSearch();
    }
  }, [recentSearches, navigate, closeSearch]);

  const handleSearchResultClick = useCallback((result) => {
    if (result.type === 'product') {
      navigate(`/product/${result.id}`);
    } else if (result.type === 'category') {
      navigate(`/shop?category=${result.slug}`);
    } else if (result.type === 'brand') {
      navigate(`/shop?brand=${result.slug}`);
    }
    closeSearch();
  }, [navigate, closeSearch]);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  }, []);

  // Navigation utilities
  const isActiveNavItem = useCallback((href) => {
    return navigationUtils.isActiveNavItem(location.pathname, href);
  }, [location.pathname]);

  const buildShopUrl = useCallback((filters) => {
    return navigationUtils.buildShopUrl(filters);
  }, []);

  // Get current breadcrumbs
  const breadcrumbs = navigationUtils.generateBreadcrumbs(
    location.pathname,
    Object.fromEntries(new URLSearchParams(location.search))
  );

  return {
    // State
    isMobileMenuOpen,
    isMegaMenuOpen,
    isUserMenuOpen,
    isSearchOpen,
    searchQuery,
    searchResults,
    recentSearches,
    isSearching,
    breadcrumbs,
    
    // Refs
    megaMenuRef,
    userMenuRef,
    searchRef,
    
    // Menu handlers
    toggleMobileMenu,
    toggleMegaMenu,
    toggleUserMenu,
    openSearch,
    closeSearch,
    closeAllMenus,
    
    // Search handlers
    setSearchQuery,
    handleSearch,
    handleSearchResultClick,
    clearRecentSearches,
    
    // Utilities
    isActiveNavItem,
    buildShopUrl,
    
    // Constants
    categories: NAVIGATION_CONSTANTS.CATEGORIES,
    featuredSections: NAVIGATION_CONSTANTS.FEATURED_SECTIONS,
    trendingSearches: NAVIGATION_CONSTANTS.SEARCH_CONFIG.TRENDING_SEARCHES
  };
};

/**
 * Hook for managing cart sidebar state
 */
export const useCartSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen(prev => !prev), []);
  
  // Close on route change
  const location = useLocation();
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);
  
  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);
  
  return {
    isOpen,
    open,
    close,
    toggle
  };
};

/**
 * Hook for managing user menu state and authentication
 */
export const useUserMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen(prev => !prev), []);
  
  const navigateToProfile = useCallback(() => {
    navigate('/profile');
    close();
  }, [navigate, close]);
  
  const navigateToOrders = useCallback(() => {
    navigate('/orders');
    close();
  }, [navigate, close]);
  
  const navigateToWishlist = useCallback(() => {
    navigate('/wishlist');
    close();
  }, [navigate, close]);
  
  return {
    isOpen,
    open,
    close,
    toggle,
    navigateToProfile,
    navigateToOrders,
    navigateToWishlist
  };
};