import React, { forwardRef } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

// Enhanced Input Component with better styling and validation
const FormInput = forwardRef(({
  type = 'text',
  label,
  error,
  required = false,
  showPasswordToggle = false,
  showPassword = false,
  onPasswordToggle,
  icon: Icon,
  placeholder,
  className = '',
  ...props
}, ref) => {
  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="h-5 w-5 text-gray-400" />
          </div>
        )}
        
        <input
          ref={ref}
          type={inputType}
          placeholder={placeholder}
          className={`
            block w-full px-3 py-3 
            ${Icon ? 'pl-10' : ''}
            ${showPasswordToggle ? 'pr-10' : ''}
            border rounded-lg shadow-sm placeholder-gray-400 
            focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
            transition-colors duration-200
            ${error 
              ? 'border-red-300 bg-red-50 text-red-900 placeholder-red-400' 
              : 'border-gray-300 bg-white text-gray-900'
            }
            ${className}
          `}
          {...props}
        />
        
        {showPasswordToggle && (
          <button
            type="button"
            onClick={onPasswordToggle}
            className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-gray-600 transition-colors"
          >
            {showPassword ? (
              <EyeOff className="h-5 w-5 text-gray-400" />
            ) : (
              <Eye className="h-5 w-5 text-gray-400" />
            )}
          </button>
        )}
      </div>
      
      {error && (
        <p className="flex items-center text-sm text-red-600 mt-1">
          <AlertCircle className="h-4 w-4 mr-1 flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
});

FormInput.displayName = 'FormInput';

// Checkbox Component
const FormCheckbox = ({ label, error, ...props }) => {
  return (
    <div className="space-y-1">
      <div className="flex items-start">
        <input
          type="checkbox"
          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-0.5"
          {...props}
        />
        {label && (
          <label className="ml-2 block text-sm text-gray-700 cursor-pointer">
            {label}
          </label>
        )}
      </div>
      
      {error && (
        <p className="flex items-center text-sm text-red-600">
          <AlertCircle className="h-4 w-4 mr-1 flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
};

// Social Login Button Component
const SocialLoginButton = ({ 
  provider, 
  onClick, 
  isLoading = false, 
  disabled = false,
  className = ''
}) => {
  const getProviderConfig = (provider) => {
    const configs = {
      google: {
        icon: '🔍',
        name: 'Google',
        bgColor: 'bg-white hover:bg-gray-50',
        textColor: 'text-gray-700',
        borderColor: 'border-gray-300'
      },
      facebook: {
        icon: '👥',
        name: 'Facebook',
        bgColor: 'bg-blue-600 hover:bg-blue-700',
        textColor: 'text-white',
        borderColor: 'border-blue-600'
      },
      github: {
        icon: '🐙',
        name: 'GitHub',
        bgColor: 'bg-gray-900 hover:bg-gray-800',
        textColor: 'text-white',
        borderColor: 'border-gray-900'
      },
      apple: {
        icon: '🍎',
        name: 'Apple',
        bgColor: 'bg-black hover:bg-gray-900',
        textColor: 'text-white',
        borderColor: 'border-black'
      }
    };
    return configs[provider] || configs.google;
  };

  const config = getProviderConfig(provider);

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`
        w-full flex items-center justify-center px-4 py-3 border rounded-lg 
        font-medium transition-colors duration-200
        ${config.bgColor} ${config.textColor} ${config.borderColor}
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {isLoading ? (
        <div className="animate-spin rounded-full h-5 w-5 border-2 border-current border-t-transparent" />
      ) : (
        <>
          <span className="text-lg mr-2">{config.icon}</span>
          Continue with {config.name}
        </>
      )}
    </button>
  );
};

// Form Container Component
const AuthFormContainer = ({ children, title, subtitle, className = '' }) => {
  return (
    <div className={`max-w-md w-full space-y-8 ${className}`}>
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          {title}
        </h2>
        {subtitle && (
          <p className="text-gray-600">
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </div>
  );
};

// Loading Button Component
const LoadingButton = ({ 
  isLoading = false, 
  loadingText = 'Loading...', 
  children, 
  disabled = false,
  variant = 'primary',
  size = 'lg',
  className = '',
  ...props 
}) => {
  const baseClasses = 'w-full font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-primary-600 hover:bg-primary-700 text-white focus:ring-primary-500 disabled:bg-primary-400',
    secondary: 'bg-gray-600 hover:bg-gray-700 text-white focus:ring-gray-500 disabled:bg-gray-400',
    outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50 focus:ring-primary-500 disabled:border-primary-400 disabled:text-primary-400'
  };
  
  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2',
    lg: 'px-4 py-3 text-lg'
  };

  return (
    <button
      disabled={disabled || isLoading}
      className={`
        ${baseClasses}
        ${variants[variant]}
        ${sizes[size]}
        ${disabled || isLoading ? 'cursor-not-allowed' : ''}
        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2" />
          {loadingText}
        </div>
      ) : (
        children
      )}
    </button>
  );
};

// Password Strength Indicator
const PasswordStrength = ({ password = '' }) => {
  const calculateStrength = (pwd) => {
    let score = 0;
    const checks = {
      length: pwd.length >= 8,
      lowercase: /[a-z]/.test(pwd),
      uppercase: /[A-Z]/.test(pwd),
      numbers: /\d/.test(pwd),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(pwd)
    };
    
    score = Object.values(checks).filter(Boolean).length;
    return { score, checks };
  };

  const { score, checks } = calculateStrength(password);
  
  const getStrengthLabel = (score) => {
    if (score === 0) return { label: '', color: '' };
    if (score <= 2) return { label: 'Weak', color: 'text-red-600' };
    if (score <= 3) return { label: 'Fair', color: 'text-orange-600' };
    if (score <= 4) return { label: 'Good', color: 'text-blue-600' };
    return { label: 'Strong', color: 'text-green-600' };
  };

  const { label, color } = getStrengthLabel(score);

  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-gray-600">Password strength:</span>
        <span className={`text-xs font-medium ${color}`}>{label}</span>
      </div>
      
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((level) => (
          <div
            key={level}
            className={`h-1 flex-1 rounded-full ${
              level <= score
                ? score <= 2 ? 'bg-red-500' 
                  : score <= 3 ? 'bg-orange-500'
                  : score <= 4 ? 'bg-blue-500' 
                  : 'bg-green-500'
                : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
      
      <ul className="mt-2 text-xs text-gray-600 space-y-1">
        <li className={checks.length ? 'text-green-600' : ''}>
          ✓ At least 8 characters
        </li>
        <li className={checks.lowercase ? 'text-green-600' : ''}>
          ✓ Lowercase letter
        </li>
        <li className={checks.uppercase ? 'text-green-600' : ''}>
          ✓ Uppercase letter
        </li>
        <li className={checks.numbers ? 'text-green-600' : ''}>
          ✓ Number
        </li>
        <li className={checks.special ? 'text-green-600' : ''}>
          ✓ Special character
        </li>
      </ul>
    </div>
  );
};

export {
  FormInput,
  FormCheckbox,
  SocialLoginButton,
  AuthFormContainer,
  LoadingButton,
  PasswordStrength
};