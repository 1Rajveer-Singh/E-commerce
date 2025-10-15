import { useState, useEffect, useCallback, useMemo } from 'react';

// Custom hook for responsive breakpoints - OPTIMIZED
export const useResponsive = () => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1200,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  const [breakpoint, setBreakpoint] = useState('desktop');

  useEffect(() => {
    let timeoutId = null;
    
    const handleResize = () => {
      // Debounce resize events to prevent excessive re-renders
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      
      timeoutId = setTimeout(() => {
        setWindowSize({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      }, 150); // 150ms debounce
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const { width } = windowSize;
    let newBreakpoint = breakpoint;
    
    if (width < 640) {
      newBreakpoint = 'mobile';
    } else if (width < 768) {
      newBreakpoint = 'sm';
    } else if (width < 1024) {
      newBreakpoint = 'md';
    } else if (width < 1280) {
      newBreakpoint = 'lg';
    } else {
      newBreakpoint = 'xl';
    }
    
    // Only update if breakpoint actually changed
    if (newBreakpoint !== breakpoint) {
      setBreakpoint(newBreakpoint);
    }
  }, [windowSize, breakpoint]);

  // Memoize computed values
  const isMobile = useMemo(() => breakpoint === 'mobile', [breakpoint]);
  const isTablet = useMemo(() => breakpoint === 'sm' || breakpoint === 'md', [breakpoint]);
  const isDesktop = useMemo(() => breakpoint === 'lg' || breakpoint === 'xl', [breakpoint]);
  const isSmallScreen = useMemo(() => windowSize.width < 768, [windowSize.width]);
  const isMediumScreen = useMemo(() => windowSize.width >= 768 && windowSize.width < 1024, [windowSize.width]);
  const isLargeScreen = useMemo(() => windowSize.width >= 1024, [windowSize.width]);

  return useMemo(() => ({
    windowSize,
    breakpoint,
    isMobile,
    isTablet,
    isDesktop,
    isSmallScreen,
    isMediumScreen,
    isLargeScreen,
  }), [windowSize, breakpoint, isMobile, isTablet, isDesktop, isSmallScreen, isMediumScreen, isLargeScreen]);
};

// Touch gesture hook for mobile interactions
export const useTouch = (onSwipe) => {
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // Minimum swipe distance (in px)
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (onSwipe) {
      if (isLeftSwipe) onSwipe('left');
      if (isRightSwipe) onSwipe('right');
    }
  };

  return {
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  };
};

// Responsive grid utility
export const getResponsiveGrid = (breakpoint, config = {}) => {
  const defaultConfig = {
    mobile: 'grid-cols-1',
    sm: 'grid-cols-2',
    md: 'grid-cols-3',
    lg: 'grid-cols-4',
    xl: 'grid-cols-5',
  };

  const finalConfig = { ...defaultConfig, ...config };

  switch (breakpoint) {
    case 'mobile':
      return finalConfig.mobile;
    case 'sm':
      return finalConfig.sm;
    case 'md':
      return finalConfig.md;
    case 'lg':
      return finalConfig.lg;
    case 'xl':
      return finalConfig.xl;
    default:
      return finalConfig.lg;
  }
};

// Responsive spacing utility
export const getResponsiveSpacing = (breakpoint, type = 'padding') => {
  const spacing = {
    mobile: type === 'padding' ? 'px-4 py-2' : 'mx-4 my-2',
    sm: type === 'padding' ? 'px-6 py-3' : 'mx-6 my-3',
    md: type === 'padding' ? 'px-8 py-4' : 'mx-8 my-4',
    lg: type === 'padding' ? 'px-12 py-6' : 'mx-12 my-6',
    xl: type === 'padding' ? 'px-16 py-8' : 'mx-16 my-8',
  };

  return spacing[breakpoint] || spacing.md;
};

// Responsive text sizing
export const getResponsiveText = (breakpoint, size = 'base') => {
  const textSizes = {
    xs: {
      mobile: 'text-xs',
      sm: 'text-sm',
      md: 'text-sm',
      lg: 'text-base',
      xl: 'text-base',
    },
    sm: {
      mobile: 'text-sm',
      sm: 'text-base',
      md: 'text-base',
      lg: 'text-lg',
      xl: 'text-lg',
    },
    base: {
      mobile: 'text-base',
      sm: 'text-lg',
      md: 'text-lg',
      lg: 'text-xl',
      xl: 'text-xl',
    },
    lg: {
      mobile: 'text-lg',
      sm: 'text-xl',
      md: 'text-xl',
      lg: 'text-2xl',
      xl: 'text-2xl',
    },
    xl: {
      mobile: 'text-xl',
      sm: 'text-2xl',
      md: 'text-2xl',
      lg: 'text-3xl',
      xl: 'text-3xl',
    },
    '2xl': {
      mobile: 'text-xl',
      sm: 'text-2xl',
      md: 'text-3xl',
      lg: 'text-4xl',
      xl: 'text-5xl',
    },
  };

  return textSizes[size]?.[breakpoint] || textSizes.base[breakpoint] || 'text-base';
};

// Mobile-first component wrapper
export const ResponsiveContainer = ({ 
  children, 
  className = '', 
  mobile = '',
  tablet = '',
  desktop = '',
  ...props 
}) => {
  const { isMobile, isTablet, isDesktop } = useResponsive();
  
  let responsiveClass = className;
  
  if (isMobile && mobile) {
    responsiveClass += ` ${mobile}`;
  } else if (isTablet && tablet) {
    responsiveClass += ` ${tablet}`;
  } else if (isDesktop && desktop) {
    responsiveClass += ` ${desktop}`;
  }

  return (
    <div className={responsiveClass} {...props}>
      {children}
    </div>
  );
};

// Responsive modal/drawer utility
export const ResponsiveModal = ({ 
  isOpen, 
  onClose, 
  children, 
  title,
  size = 'default' // default, full, drawer
}) => {
  const { isMobile } = useResponsive();

  if (!isOpen) return null;

  const getModalClasses = () => {
    if (isMobile) {
      return size === 'drawer' 
        ? 'fixed inset-x-0 bottom-0 bg-white rounded-t-2xl shadow-xl transform transition-transform max-h-[90vh] overflow-y-auto'
        : 'fixed inset-4 bg-white rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto';
    }

    switch (size) {
      case 'full':
        return 'fixed inset-8 bg-white rounded-xl shadow-xl overflow-y-auto';
      case 'drawer':
        return 'fixed right-0 top-0 h-full w-96 bg-white shadow-xl transform transition-transform overflow-y-auto';
      default:
        return 'bg-white rounded-xl shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto';
    }
  };

  const overlayClasses = isMobile && size === 'drawer' 
    ? 'fixed inset-0 bg-gray-600 bg-opacity-50 flex items-end justify-center z-50'
    : 'fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50';

  return (
    <div className={overlayClasses} onClick={onClose}>
      <div className={getModalClasses()} onClick={(e) => e.stopPropagation()}>
        {title && (
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 p-1"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
};

// Touch-optimized button component
export const TouchButton = ({ 
  children, 
  className = '', 
  size = 'default',
  variant = 'primary',
  ...props 
}) => {
  const { isMobile } = useResponsive();

  const getSizeClasses = () => {
    if (isMobile) {
      switch (size) {
        case 'sm': return 'px-4 py-3 text-sm min-h-[44px]';
        case 'lg': return 'px-8 py-4 text-lg min-h-[48px]';
        default: return 'px-6 py-3 text-base min-h-[44px]';
      }
    }
    
    switch (size) {
      case 'sm': return 'px-3 py-2 text-sm';
      case 'lg': return 'px-6 py-3 text-lg';
      default: return 'px-4 py-2 text-base';
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'secondary':
        return 'bg-gray-100 text-gray-900 hover:bg-gray-200 active:bg-gray-300';
      case 'outline':
        return 'border border-gray-300 text-gray-700 hover:bg-gray-50 active:bg-gray-100';
      case 'danger':
        return 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800';
      default:
        return 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800';
    }
  };

  const baseClasses = 'font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  const touchClasses = isMobile ? 'active:scale-95 transition-transform' : '';
  
  const allClasses = `${baseClasses} ${getSizeClasses()} ${getVariantClasses()} ${touchClasses} ${className}`;

  return (
    <button className={allClasses} {...props}>
      {children}
    </button>
  );
};

// Responsive navigation utilities
export const getNavHeight = (isMobile) => {
  return isMobile ? 'h-16' : 'h-20';
};

export const getMobileMenuClasses = (isOpen) => {
  return `fixed inset-0 z-50 bg-white transform transition-transform duration-300 ease-in-out ${
    isOpen ? 'translate-x-0' : 'translate-x-full'
  }`;
};

// Responsive image component
export const ResponsiveImage = ({ 
  src, 
  alt, 
  className = '',
  mobileSize = 'w-full h-48',
  desktopSize = 'w-full h-64',
  ...props 
}) => {
  const { isMobile } = useResponsive();
  const sizeClass = isMobile ? mobileSize : desktopSize;
  
  return (
    <img 
      src={src} 
      alt={alt} 
      className={`object-cover ${sizeClass} ${className}`} 
      {...props} 
    />
  );
};

export default {
  useResponsive,
  useTouch,
  getResponsiveGrid,
  getResponsiveSpacing,
  getResponsiveText,
  ResponsiveContainer,
  ResponsiveModal,
  TouchButton,
  getNavHeight,
  getMobileMenuClasses,
  ResponsiveImage,
};