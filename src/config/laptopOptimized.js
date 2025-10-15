// Laptop-optimized responsive configuration for Elecxo
export const laptopBreakpoints = {
  mobile: 320,      // 320px - 767px (mobile)
  tablet: 768,      // 768px - 1023px (tablet) 
  laptopSm: 1024,   // 1024px - 1365px (small laptop)
  laptop: 1366,     // 1366px - 1599px (standard laptop) - PRIMARY TARGET
  laptopLg: 1600,   // 1600px - 1919px (large laptop)
  desktop: 1920     // 1920px+ (desktop)
};

// Laptop-focused grid systems
export const laptopGrids = {
  // Product grids optimized for laptop screens
  productGrid: {
    mobile: 'grid-cols-1',
    tablet: 'grid-cols-2', 
    laptopSm: 'grid-cols-3',
    laptop: 'grid-cols-4',      // Perfect 4-column layout for 1366px
    laptopLg: 'grid-cols-5',
    desktop: 'grid-cols-6'
  },
  
  // Category grids
  categoryGrid: {
    mobile: 'grid-cols-1',
    tablet: 'grid-cols-2',
    laptopSm: 'grid-cols-3', 
    laptop: 'grid-cols-4',      // Balanced category display
    laptopLg: 'grid-cols-4',
    desktop: 'grid-cols-5'
  },
  
  // Feature sections
  featureGrid: {
    mobile: 'grid-cols-1',
    tablet: 'grid-cols-2',
    laptopSm: 'grid-cols-2',
    laptop: 'grid-cols-3',      // 3-column features
    laptopLg: 'grid-cols-4',
    desktop: 'grid-cols-4'
  }
};

// Container sizes for laptop optimization
export const laptopContainers = {
  mobile: 'max-w-full px-4',
  tablet: 'max-w-3xl px-6',
  laptopSm: 'max-w-5xl px-6',
  laptop: 'max-w-6xl px-8',       // 1152px content width (perfect for 1366px)
  laptopLg: 'max-w-7xl px-8',     // 1280px content width
  desktop: 'max-w-7xl px-12'
};

// Spacing system optimized for laptops
export const laptopSpacing = {
  // Section spacing
  sectionY: {
    mobile: 'py-8',
    tablet: 'py-12',
    laptop: 'py-16',              // Balanced vertical rhythm
    laptopLg: 'py-20',
    desktop: 'py-24'
  },
  
  // Card spacing
  cardGap: {
    mobile: 'gap-4',
    tablet: 'gap-6',
    laptop: 'gap-6',              // Perfect card spacing
    laptopLg: 'gap-8',
    desktop: 'gap-8'
  },
  
  // Content spacing
  contentGap: {
    mobile: 'gap-4',
    tablet: 'gap-6',
    laptop: 'gap-8',              // Readable content spacing
    laptopLg: 'gap-10',
    desktop: 'gap-12'
  }
};

// Typography scale for laptops
export const laptopTypography = {
  hero: {
    mobile: 'text-3xl',
    tablet: 'text-4xl',
    laptop: 'text-5xl',           // Prominent but not overwhelming
    laptopLg: 'text-6xl',
    desktop: 'text-7xl'
  },
  
  heading: {
    mobile: 'text-2xl',
    tablet: 'text-3xl', 
    laptop: 'text-4xl',           // Clear hierarchy
    laptopLg: 'text-4xl',
    desktop: 'text-5xl'
  },
  
  subheading: {
    mobile: 'text-lg',
    tablet: 'text-xl',
    laptop: 'text-2xl',           // Readable subheadings
    laptopLg: 'text-2xl',
    desktop: 'text-3xl'
  },
  
  body: {
    mobile: 'text-sm',
    tablet: 'text-base',
    laptop: 'text-base',          // Comfortable reading
    laptopLg: 'text-lg',
    desktop: 'text-lg'
  }
};

// Component heights optimized for laptop viewports
export const laptopComponentSizes = {
  navbar: {
    mobile: 'h-16',
    tablet: 'h-18',
    laptop: 'h-20',               // Balanced navbar height
    laptopLg: 'h-22',
    desktop: 'h-24'
  },
  
  hero: {
    mobile: 'h-96',
    tablet: 'h-[500px]',
    laptop: 'h-[600px]',          // Perfect hero section for laptops
    laptopLg: 'h-[700px]',
    desktop: 'h-[800px]'
  },
  
  productCard: {
    mobile: 'h-80',
    tablet: 'h-96',
    laptop: 'h-[420px]',          // Optimal card height for 4-column grid
    laptopLg: 'h-[450px]',
    desktop: 'h-[480px]'
  }
};

// Sidebar and layout ratios for laptops
export const laptopLayoutRatios = {
  // Sidebar layouts (e.g., product filters + content)
  sidebarLayout: {
    mobile: 'grid-cols-1',        // Stacked on mobile
    tablet: 'grid-cols-1',        // Still stacked on tablet
    laptop: 'grid-cols-[280px_1fr]',  // Perfect sidebar ratio for 1366px
    laptopLg: 'grid-cols-[320px_1fr]',
    desktop: 'grid-cols-[360px_1fr]'
  },
  
  // Two-column content layouts
  twoColumn: {
    mobile: 'grid-cols-1',
    tablet: 'grid-cols-1',
    laptop: 'grid-cols-2',        // Side-by-side content
    laptopLg: 'grid-cols-2',
    desktop: 'grid-cols-2'
  },
  
  // Three-column layouts (rare, but useful)
  threeColumn: {
    mobile: 'grid-cols-1',
    tablet: 'grid-cols-2',
    laptop: 'grid-cols-3',        // Clean three-column layout
    laptopLg: 'grid-cols-3',
    desktop: 'grid-cols-3'
  }
};

// Helper function to get responsive classes
export const getLaptopResponsiveClasses = (config, breakpoint = 'laptop') => {
  if (typeof config === 'string') return config;
  if (typeof config === 'object') {
    // Return the appropriate class for the breakpoint, with fallbacks
    return config[breakpoint] || 
           config.laptop || 
           config.tablet || 
           config.mobile || 
           '';
  }
  return '';
};

// Media query helpers for CSS-in-JS or Tailwind
export const laptopMediaQueries = {
  mobile: '@media (max-width: 767px)',
  tablet: '@media (min-width: 768px) and (max-width: 1023px)', 
  laptopSm: '@media (min-width: 1024px) and (max-width: 1365px)',
  laptop: '@media (min-width: 1366px) and (max-width: 1599px)',      // Primary target
  laptopLg: '@media (min-width: 1600px) and (max-width: 1919px)',
  desktop: '@media (min-width: 1920px)',
  
  // Laptop-focused queries
  laptopAndUp: '@media (min-width: 1366px)',
  laptopOnly: '@media (min-width: 1366px) and (max-width: 1919px)',
};

export default {
  breakpoints: laptopBreakpoints,
  grids: laptopGrids,
  containers: laptopContainers,
  spacing: laptopSpacing,
  typography: laptopTypography,
  componentSizes: laptopComponentSizes,
  layoutRatios: laptopLayoutRatios,
  getClasses: getLaptopResponsiveClasses,
  mediaQueries: laptopMediaQueries
};