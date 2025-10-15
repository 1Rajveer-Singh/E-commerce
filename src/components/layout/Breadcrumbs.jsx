import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRightIcon, HomeIcon } from '@heroicons/react/24/outline';

const Breadcrumbs = ({ items = [] }) => {
  const location = useLocation();
  
  // Auto-generate breadcrumbs if no items provided
  const generateBreadcrumbs = () => {
    const pathSegments = location.pathname.split('/').filter(Boolean);
    const breadcrumbs = [{ name: 'Home', href: '/', icon: HomeIcon }];
    
    let currentPath = '';
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      
      // Convert segment to readable name
      let name = segment
        .replace(/-/g, ' ')
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      
      // Special cases for common routes
      if (segment === 'shop') name = 'Shop';
      else if (segment === 'cart') name = 'Shopping Cart';
      else if (segment === 'checkout') name = 'Checkout';
      else if (segment === 'profile') name = 'My Profile';
      else if (segment === 'orders') name = 'Order History';
      else if (segment === 'wishlist') name = 'Wishlist';
      else if (segment === 'product') name = 'Product';
      else if (segment === 'category') name = 'Category';
      else if (segment === 'admin') name = 'Admin Dashboard';
      
      breadcrumbs.push({
        name,
        href: currentPath,
        current: index === pathSegments.length - 1
      });
    });
    
    return breadcrumbs;
  };

  const breadcrumbItems = items.length > 0 ? items : generateBreadcrumbs();
  
  if (breadcrumbItems.length <= 1) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className="bg-gray-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ol className="flex items-center space-x-2 py-3 text-sm">
          {breadcrumbItems.map((item, index) => {
            const isLast = index === breadcrumbItems.length - 1;
            const IconComponent = item.icon;
            
            return (
              <li key={item.href} className="flex items-center">
                {index > 0 && (
                  <ChevronRightIcon className="w-4 h-4 text-gray-400 mr-2" />
                )}
                
                {isLast ? (
                  <span className="font-medium text-gray-900 flex items-center gap-1">
                    {IconComponent && <IconComponent className="w-4 h-4" />}
                    {item.name}
                  </span>
                ) : (
                  <Link
                    to={item.href}
                    className="text-gray-600 hover:text-primary-600 transition-colors flex items-center gap-1"
                  >
                    {IconComponent && <IconComponent className="w-4 h-4" />}
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
};

// Pre-defined breadcrumb configurations for common pages
export const breadcrumbConfigs = {
  shop: [
    { name: 'Home', href: '/', icon: HomeIcon },
    { name: 'Shop', href: '/shop', current: true }
  ],
  
  product: (productName = 'Product Details', categoryName = 'Shop') => [
    { name: 'Home', href: '/', icon: HomeIcon },
    { name: 'Shop', href: '/shop' },
    { name: categoryName, href: '/shop?category=' + categoryName.toLowerCase() },
    { name: productName, href: '#', current: true }
  ],
  
  cart: [
    { name: 'Home', href: '/', icon: HomeIcon },
    { name: 'Shopping Cart', href: '/cart', current: true }
  ],
  
  checkout: [
    { name: 'Home', href: '/', icon: HomeIcon },
    { name: 'Shopping Cart', href: '/cart' },
    { name: 'Checkout', href: '/checkout', current: true }
  ],
  
  profile: [
    { name: 'Home', href: '/', icon: HomeIcon },
    { name: 'My Account', href: '/profile', current: true }
  ],
  
  orders: [
    { name: 'Home', href: '/', icon: HomeIcon },
    { name: 'My Account', href: '/profile' },
    { name: 'Order History', href: '/orders', current: true }
  ],
  
  wishlist: [
    { name: 'Home', href: '/', icon: HomeIcon },
    { name: 'My Account', href: '/profile' },
    { name: 'Wishlist', href: '/wishlist', current: true }
  ]
};

export default Breadcrumbs;