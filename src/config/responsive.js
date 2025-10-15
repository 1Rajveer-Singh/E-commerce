// Responsive breakpoints configuration
export const breakpoints = {
  mobile: 0,      // 0px and up (default mobile-first)
  sm: 640,        // 640px and up (large mobile)
  md: 768,        // 768px and up (tablet)
  lg: 1024,       // 1024px and up (small desktop)
  xl: 1280,       // 1280px and up (large desktop)
  '2xl': 1536     // 1536px and up (extra large desktop)
};

// Mobile-first media queries
export const mediaQueries = {
  mobile: `@media (max-width: ${breakpoints.sm - 1}px)`,
  tablet: `@media (min-width: ${breakpoints.sm}px) and (max-width: ${breakpoints.lg - 1}px)`,
  desktop: `@media (min-width: ${breakpoints.lg}px)`,
  sm: `@media (min-width: ${breakpoints.sm}px)`,
  md: `@media (min-width: ${breakpoints.md}px)`,
  lg: `@media (min-width: ${breakpoints.lg}px)`,
  xl: `@media (min-width: ${breakpoints.xl}px)`,
  '2xl': `@media (min-width: ${breakpoints['2xl']}px)`
};

// Component-specific responsive configs
export const componentConfigs = {
  navigation: {
    mobile: {
      height: '64px',
      padding: '16px',
      fontSize: '14px'
    },
    desktop: {
      height: '80px',
      padding: '24px', 
      fontSize: '16px'
    }
  },
  
  productCard: {
    mobile: {
      padding: '12px',
      imageAspect: '1:1',
      titleLines: 2,
      descriptionLines: 0
    },
    tablet: {
      padding: '16px',
      imageAspect: '4:3',
      titleLines: 2,
      descriptionLines: 1
    },
    desktop: {
      padding: '20px',
      imageAspect: '4:3', 
      titleLines: 2,
      descriptionLines: 2
    }
  },

  grid: {
    products: {
      mobile: 1,
      sm: 2,
      md: 3,
      lg: 4,
      xl: 5
    },
    categories: {
      mobile: 2,
      sm: 3,
      md: 4,
      lg: 6,
      xl: 8
    },
    features: {
      mobile: 1,
      sm: 2,
      md: 2,
      lg: 3,
      xl: 4
    }
  },

  spacing: {
    section: {
      mobile: {
        paddingX: '16px',
        paddingY: '32px',
        gap: '24px'
      },
      tablet: {
        paddingX: '24px',
        paddingY: '48px',
        gap: '32px'
      },
      desktop: {
        paddingX: '32px',
        paddingY: '64px',
        gap: '48px'
      }
    },
    container: {
      mobile: {
        maxWidth: '100%',
        padding: '16px'
      },
      tablet: {
        maxWidth: '768px',
        padding: '24px'
      },
      desktop: {
        maxWidth: '1280px',
        padding: '32px'
      }
    }
  },

  typography: {
    heading: {
      mobile: {
        h1: 'text-2xl',
        h2: 'text-xl',
        h3: 'text-lg',
        h4: 'text-base',
        lineHeight: 'leading-tight'
      },
      tablet: {
        h1: 'text-3xl',
        h2: 'text-2xl',
        h3: 'text-xl',
        h4: 'text-lg',
        lineHeight: 'leading-tight'
      },
      desktop: {
        h1: 'text-4xl',
        h2: 'text-3xl',
        h3: 'text-2xl',
        h4: 'text-xl',
        lineHeight: 'leading-relaxed'
      }
    },
    body: {
      mobile: {
        base: 'text-sm',
        large: 'text-base',
        small: 'text-xs'
      },
      desktop: {
        base: 'text-base',
        large: 'text-lg',
        small: 'text-sm'
      }
    }
  },

  buttons: {
    mobile: {
      minHeight: '44px',
      minWidth: '44px',
      padding: '12px 16px',
      fontSize: 'text-base',
      borderRadius: 'rounded-lg'
    },
    desktop: {
      minHeight: '40px',
      minWidth: '40px',
      padding: '8px 16px',
      fontSize: 'text-sm',
      borderRadius: 'rounded-md'
    }
  },

  forms: {
    mobile: {
      inputHeight: '48px',
      inputPadding: '12px 16px',
      inputFontSize: 'text-base',
      labelFontSize: 'text-sm',
      borderRadius: 'rounded-lg'
    },
    desktop: {
      inputHeight: '40px',
      inputPadding: '8px 12px',
      inputFontSize: 'text-sm',
      labelFontSize: 'text-sm',
      borderRadius: 'rounded-md'
    }
  },

  modals: {
    mobile: {
      width: 'w-full',
      maxWidth: 'max-w-none',
      margin: 'm-4',
      position: 'fixed inset-4',
      borderRadius: 'rounded-2xl'
    },
    tablet: {
      width: 'w-full',
      maxWidth: 'max-w-lg',
      margin: 'm-6',
      position: 'relative',
      borderRadius: 'rounded-xl'
    },
    desktop: {
      width: 'w-full',
      maxWidth: 'max-w-2xl',
      margin: 'm-8',
      position: 'relative',
      borderRadius: 'rounded-lg'
    }
  }
};

// Utility functions for responsive classes
export const getResponsiveClasses = (config, deviceType = 'mobile') => {
  return config[deviceType] || config.mobile || {};
};

export const buildResponsiveClass = (baseClass, variants = {}) => {
  let classes = baseClass;
  
  Object.entries(variants).forEach(([breakpoint, value]) => {
    if (breakpoint === 'mobile') {
      classes += ` ${value}`;
    } else {
      classes += ` ${breakpoint}:${value}`;
    }
  });
  
  return classes;
};

export const getGridClasses = (type = 'products', customConfig = {}) => {
  const config = { ...componentConfigs.grid[type], ...customConfig };
  
  return buildResponsiveClass('grid gap-4', {
    mobile: `grid-cols-${config.mobile}`,
    sm: `grid-cols-${config.sm}`,
    md: `grid-cols-${config.md}`,
    lg: `grid-cols-${config.lg}`,
    xl: `grid-cols-${config.xl}`
  });
};

export const getSpacingClasses = (type = 'section', size = 'mobile') => {
  const config = componentConfigs.spacing[type][size];
  
  return {
    paddingX: config.paddingX,
    paddingY: config.paddingY,
    gap: config.gap
  };
};

export const getTypographyClasses = (element, size = 'mobile') => {
  return componentConfigs.typography.heading[size][element];
};

export default {
  breakpoints,
  mediaQueries,
  componentConfigs,
  getResponsiveClasses,
  buildResponsiveClass,
  getGridClasses,
  getSpacingClasses,
  getTypographyClasses
};