// Navigation utilities and constants for the e-commerce platform

export const NAVIGATION_CONSTANTS = {
  // Main navigation items
  MAIN_NAV: [
    { name: 'Home', href: '/', key: 'home' },
    { name: 'Categories', href: '#', key: 'categories', hasDropdown: true },
    { name: 'Deals', href: '/shop?featured=deals', key: 'deals' },
    { name: 'New Arrivals', href: '/shop?featured=new', key: 'new' },
    { name: 'About', href: '/about', key: 'about' },
    { name: 'Contact', href: '/contact', key: 'contact' }
  ],

  // Category hierarchy for mega menu
  CATEGORIES: [
    {
      id: 1,
      name: 'Smartphones',
      slug: 'smartphones',
      icon: 'smartphone',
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
      icon: 'laptop',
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
      icon: 'headphones',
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
      icon: 'camera',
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
      icon: 'watch',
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
      icon: 'gamepad2',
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
      icon: 'mouse',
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
      icon: 'cpu',
      subcategories: [
        { id: 36, name: 'Graphics Cards', slug: 'graphics-cards' },
        { id: 37, name: 'Processors', slug: 'processors' },
        { id: 38, name: 'Memory (RAM)', slug: 'memory' },
        { id: 39, name: 'Motherboards', slug: 'motherboards' },
        { id: 40, name: 'Storage Drives', slug: 'storage-drives' }
      ]
    }
  ],

  // Featured sections for mega menu
  FEATURED_SECTIONS: [
    {
      title: 'Trending Now',
      href: '/shop?featured=trending',
      gradient: 'from-orange-50 to-red-50',
      hoverGradient: 'from-orange-100 to-red-100',
      icon: 'trending-up',
      description: 'Hot products this week',
      iconColor: 'text-orange-600'
    },
    {
      title: 'Best Deals',
      href: '/shop?featured=deals',
      gradient: 'from-green-50 to-emerald-50',
      hoverGradient: 'from-green-100 to-emerald-100',
      icon: 'tag',
      description: 'Up to 70% off',
      iconColor: 'text-green-600'
    },
    {
      title: 'New Arrivals',
      href: '/shop?featured=new',
      gradient: 'from-blue-50 to-indigo-50',
      hoverGradient: 'from-blue-100 to-indigo-100',
      icon: 'zap',
      description: 'Latest products',
      iconColor: 'text-blue-600'
    }
  ],

  // Search suggestions and trending terms
  SEARCH_CONFIG: {
    TRENDING_SEARCHES: [
      'iPhone 15',
      'MacBook Pro',
      'AirPods Pro',
      'Gaming Laptop',
      'Wireless Headphones',
      'Smart Watch'
    ],
    
    POPULAR_BRANDS: [
      'Apple', 'Samsung', 'Sony', 'Google', 'Microsoft', 
      'Dell', 'HP', 'Asus', 'LG', 'Canon', 'Nikon'
    ],

    SUGGESTION_TYPES: {
      PRODUCT: 'product',
      CATEGORY: 'category',
      BRAND: 'brand'
    }
  }
};

// Utility functions for navigation
export const navigationUtils = {
  // Get category by slug
  getCategoryBySlug: (slug) => {
    return NAVIGATION_CONSTANTS.CATEGORIES.find(cat => cat.slug === slug);
  },

  // Get subcategory by category and subcategory slug
  getSubcategoryBySlug: (categorySlug, subcategorySlug) => {
    const category = navigationUtils.getCategoryBySlug(categorySlug);
    return category?.subcategories?.find(sub => sub.slug === subcategorySlug);
  },

  // Build shop URL with filters
  buildShopUrl: (filters = {}) => {
    const params = new URLSearchParams();
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value && value !== 'all') {
        params.append(key, value);
      }
    });

    const queryString = params.toString();
    return `/shop${queryString ? `?${queryString}` : ''}`;
  },

  // Generate breadcrumb items for a given path
  generateBreadcrumbs: (pathname, params = {}) => {
    const breadcrumbs = [{ name: 'Home', href: '/' }];
    const segments = pathname.split('/').filter(Boolean);

    let currentPath = '';
    segments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      
      let name = segment.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
      
      // Handle special cases
      switch (segment) {
        case 'shop':
          name = 'Shop';
          if (params.category) {
            const category = navigationUtils.getCategoryBySlug(params.category);
            if (category) {
              breadcrumbs.push({
                name: 'Shop',
                href: '/shop'
              });
              breadcrumbs.push({
                name: category.name,
                href: `/shop?category=${category.slug}`,
                current: !params.subcategory
              });
              
              if (params.subcategory) {
                const subcategory = navigationUtils.getSubcategoryBySlug(params.category, params.subcategory);
                if (subcategory) {
                  breadcrumbs.push({
                    name: subcategory.name,
                    href: `/shop?category=${params.category}&subcategory=${params.subcategory}`,
                    current: true
                  });
                }
              }
              return;
            }
          }
          break;
        case 'product':
          if (params.productName) {
            breadcrumbs.push({
              name: 'Shop',
              href: '/shop'
            });
            if (params.categoryName) {
              breadcrumbs.push({
                name: params.categoryName,
                href: `/shop?category=${params.categoryName.toLowerCase()}`
              });
            }
            breadcrumbs.push({
              name: params.productName,
              href: currentPath,
              current: true
            });
            return;
          }
          name = 'Product Details';
          break;
        case 'cart':
          name = 'Shopping Cart';
          break;
        case 'checkout':
          breadcrumbs.push({
            name: 'Shopping Cart',
            href: '/cart'
          });
          name = 'Checkout';
          break;
        case 'profile':
          name = 'My Account';
          break;
        case 'orders':
          breadcrumbs.push({
            name: 'My Account',
            href: '/profile'
          });
          name = 'Order History';
          break;
        case 'wishlist':
          breadcrumbs.push({
            name: 'My Account',
            href: '/profile'
          });
          name = 'Wishlist';
          break;
        case 'admin':
          name = 'Admin Dashboard';
          break;
      }
      
      breadcrumbs.push({
        name,
        href: currentPath,
        current: index === segments.length - 1
      });
    });

    return breadcrumbs;
  },

  // Check if current path matches navigation item
  isActiveNavItem: (pathname, navHref) => {
    if (navHref === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(navHref);
  },

  // Format search query for URL
  formatSearchQuery: (query) => {
    return encodeURIComponent(query.trim().toLowerCase());
  },

  // Parse search filters from URL params
  parseSearchFilters: (searchParams) => {
    const filters = {};
    
    for (const [key, value] of searchParams.entries()) {
      filters[key] = value;
    }
    
    return filters;
  }
};

// Animation variants for navigation components
export const navigationAnimations = {
  megaMenu: {
    hidden: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.2 }
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: 'easeOut' }
    }
  },
  
  mobileMenu: {
    hidden: {
      opacity: 0,
      height: 0,
      transition: { duration: 0.2 }
    },
    visible: {
      opacity: 1,
      height: 'auto',
      transition: { duration: 0.3, ease: 'easeOut' }
    }
  },
  
  searchModal: {
    hidden: {
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.2 }
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3, ease: 'easeOut' }
    }
  }
};

export default {
  NAVIGATION_CONSTANTS,
  navigationUtils,
  navigationAnimations
};