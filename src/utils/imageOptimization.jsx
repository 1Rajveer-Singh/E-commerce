import React, { useState, useRef, useCallback, useEffect } from 'react';

// Image optimization configuration
const IMAGE_CONFIG = {
  // Quality settings for different image types
  quality: {
    thumbnail: 60,
    medium: 75,
    large: 85,
    hero: 90
  },
  
  // Breakpoints for responsive images
  breakpoints: {
    mobile: 480,
    tablet: 768,
    desktop: 1024,
    large: 1400
  },
  
  // Format priority (browser will use first supported format)
  formats: ['avif', 'webp', 'jpg'],
  
  // Lazy loading settings
  lazyLoading: {
    rootMargin: '50px',
    threshold: 0.1
  },
  
  // Placeholder settings
  placeholder: {
    blur: true,
    color: '#f3f4f6',
    shimmer: true
  }
};

// Generate optimized image URLs
export const generateImageUrl = (src, options = {}) => {
  const {
    width,
    height,
    quality = IMAGE_CONFIG.quality.medium,
    format = 'auto',
    fit = 'cover'
  } = options;

  // If it's already an external URL, return as is
  if (src.startsWith('http://') || src.startsWith('https://')) {
    return src;
  }

  // For local images, you might want to use a service like Cloudinary, Imgix, or your own image optimization service
  // This is a placeholder implementation
  const params = new URLSearchParams();
  
  if (width) params.set('w', width);
  if (height) params.set('h', height);
  if (quality) params.set('q', quality);
  if (format !== 'auto') params.set('f', format);
  if (fit) params.set('fit', fit);

  return `${src}${params.toString() ? `?${params.toString()}` : ''}`;
};

// Generate responsive image sources
export const generateResponsiveSources = (src, sizes = {}) => {
  const sources = [];
  
  // Generate sources for different formats and sizes
  IMAGE_CONFIG.formats.forEach(format => {
    const srcSet = Object.entries({
      ...IMAGE_CONFIG.breakpoints,
      ...sizes
    }).map(([key, width]) => {
      const url = generateImageUrl(src, { width, format });
      return `${url} ${width}w`;
    }).join(', ');

    sources.push({
      type: `image/${format}`,
      srcSet,
      sizes: '(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw'
    });
  });

  return sources;
};

// Optimized Image Component
export const OptimizedImage = ({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
  quality,
  sizes,
  onLoad,
  onError,
  placeholder = 'blur',
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(priority);
  const imgRef = useRef(null);
  const observerRef = useRef(null);

  // Intersection Observer for lazy loading
  const observerCallback = useCallback((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        if (observerRef.current) {
          observerRef.current.disconnect();
        }
      }
    });
  }, []);

  useEffect(() => {
    if (!priority && imgRef.current && 'IntersectionObserver' in window) {
      observerRef.current = new IntersectionObserver(observerCallback, {
        rootMargin: IMAGE_CONFIG.lazyLoading.rootMargin,
        threshold: IMAGE_CONFIG.lazyLoading.threshold
      });
      
      observerRef.current.observe(imgRef.current);
      
      return () => {
        if (observerRef.current) {
          observerRef.current.disconnect();
        }
      };
    }
  }, [priority, observerCallback]);

  const handleLoad = useCallback((e) => {
    setIsLoaded(true);
    onLoad?.(e);
  }, [onLoad]);

  const handleError = useCallback((e) => {
    setIsError(true);
    onError?.(e);
  }, [onError]);

  // Generate responsive sources
  const responsiveSources = generateResponsiveSources(src, sizes);
  
  // Main image URL
  const mainSrc = generateImageUrl(src, { width, height, quality });
  
  // Placeholder URL (low quality, small size)
  const placeholderSrc = generateImageUrl(src, { 
    width: Math.min(width || 40, 40), 
    height: Math.min(height || 40, 40), 
    quality: 10 
  });

  return (
    <div 
      ref={imgRef}
      className={`relative overflow-hidden ${className}`}
      style={{ width, height }}
      {...props}
    >
      {/* Placeholder */}
      {!isLoaded && !isError && (
        <div className="absolute inset-0 flex items-center justify-center">
          {placeholder === 'blur' && (
            <img
              src={placeholderSrc}
              alt=""
              className="w-full h-full object-cover filter blur-sm scale-110"
              loading="eager"
            />
          )}
          {placeholder === 'shimmer' && (
            <div className="w-full h-full bg-gray-200 animate-pulse" />
          )}
          {placeholder === 'color' && (
            <div 
              className="w-full h-full"
              style={{ backgroundColor: IMAGE_CONFIG.placeholder.color }}
            />
          )}
        </div>
      )}

      {/* Main Image */}
      {(isIntersecting || priority) && (
        <picture>
          {responsiveSources.map((source, index) => (
            <source
              key={index}
              type={source.type}
              srcSet={source.srcSet}
              sizes={source.sizes}
            />
          ))}
          <img
            src={mainSrc}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={handleLoad}
            onError={handleError}
            className={`
              w-full h-full object-cover transition-opacity duration-300
              ${isLoaded ? 'opacity-100' : 'opacity-0'}
              ${isError ? 'hidden' : ''}
            `}
          />
        </picture>
      )}

      {/* Error State */}
      {isError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
          <div className="text-center text-gray-500">
            <svg 
              className="w-8 h-8 mx-auto mb-2" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path 
                fillRule="evenodd" 
                d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" 
                clipRule="evenodd" 
              />
            </svg>
            <p className="text-xs">Failed to load image</p>
          </div>
        </div>
      )}

      {/* Loading Indicator */}
      {!isLoaded && !isError && (isIntersecting || priority) && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}
    </div>
  );
};

// Background Image Component with optimization
export const OptimizedBackgroundImage = ({
  src,
  children,
  className = '',
  quality,
  ...props
}) => {
  const [imageUrl, setImageUrl] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    const optimizedSrc = generateImageUrl(src, { quality });
    
    img.onload = () => {
      setImageUrl(optimizedSrc);
      setIsLoaded(true);
    };
    
    img.src = optimizedSrc;
  }, [src, quality]);

  return (
    <div
      className={`relative ${className}`}
      style={{
        backgroundImage: isLoaded ? `url(${imageUrl})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
      {...props}
    >
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
      {children}
    </div>
  );
};

// Image preloading utility
export const preloadImages = (urls, options = {}) => {
  return Promise.all(
    urls.map(url => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = generateImageUrl(url, options);
      });
    })
  );
};

// React hook for image preloading
export const useImagePreloader = (urls, options = {}) => {
  const [loadedImages, setLoadedImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!urls || urls.length === 0) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    preloadImages(urls, options)
      .then(images => {
        setLoadedImages(images);
        setIsLoading(false);
      })
      .catch(err => {
        setError(err);
        setIsLoading(false);
      });
  }, [urls, options]);

  return { loadedImages, isLoading, error };
};

// Image compression utility for uploads
export const compressImage = (file, maxWidth = 1920, maxHeight = 1080, quality = 0.8) => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      // Calculate new dimensions
      let { width, height } = img;
      
      if (width > height) {
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
      } else {
        if (height > maxHeight) {
          width = (width * maxHeight) / height;
          height = maxHeight;
        }
      }

      canvas.width = width;
      canvas.height = height;

      // Draw and compress
      ctx.drawImage(img, 0, 0, width, height);
      
      canvas.toBlob(
        (blob) => resolve(blob),
        file.type,
        quality
      );
    };

    img.src = URL.createObjectURL(file);
  });
};

export default OptimizedImage;