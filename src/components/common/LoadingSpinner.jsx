import { useState, useEffect } from 'react';

const LoadingSpinner = ({ 
  size = 'medium', 
  color = 'primary', 
  overlay = false,
  text = 'Loading...',
  show = true 
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!show || !mounted) {
    return null;
  }

  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12',
    xlarge: 'w-16 h-16'
  };

  const colorClasses = {
    primary: 'text-blue-600',
    secondary: 'text-gray-600',
    white: 'text-white',
    success: 'text-green-600',
    warning: 'text-yellow-600',
    danger: 'text-red-600'
  };

  const overlayStyles = overlay ? {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999
  } : {};

  const SpinnerComponent = () => (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className={`animate-spin rounded-full border-2 border-gray-300 border-t-current ${sizeClasses[size]} ${colorClasses[color]}`}>
        <span className="sr-only">Loading</span>
      </div>
      {text && (
        <div className={`text-sm ${colorClasses[color]} font-medium`}>
          {text}
        </div>
      )}
    </div>
  );

  if (overlay) {
    return (
      <div style={overlayStyles} data-testid="loading-overlay">
        <div className="bg-white rounded-lg p-6 shadow-lg">
          <SpinnerComponent />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-4" data-testid="loading-spinner">
      <SpinnerComponent />
    </div>
  );
};

// Preset configurations for common use cases
export const PageLoader = () => (
  <LoadingSpinner 
    size="large" 
    overlay={true} 
    text="Loading page..." 
    data-testid="page-loader"
  />
);

export const ButtonLoader = ({ color = 'white' }) => (
  <LoadingSpinner 
    size="small" 
    color={color} 
    text=""
    data-testid="button-loader"
  />
);

export const CardLoader = () => (
  <LoadingSpinner 
    size="medium" 
    text="Loading..." 
    data-testid="card-loader"
  />
);

export const InlineLoader = ({ text = "Loading..." }) => (
  <div className="flex items-center gap-2 py-2" data-testid="inline-loader">
    <div className="w-4 h-4 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600"></div>
    <span className="text-sm text-gray-600">{text}</span>
  </div>
);

export default LoadingSpinner;