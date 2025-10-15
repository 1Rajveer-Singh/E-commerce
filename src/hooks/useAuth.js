import { useState, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { 
  loginUser, 
  registerUser, 
  logoutUser, 
  clearError,
  refreshToken 
} from '../store/slices/authSlice';

// Main authentication hook
export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  const { 
    user, 
    token, 
    isAuthenticated, 
    isLoading, 
    error,
    isLocked,
    lockTime 
  } = useSelector((state) => state.auth);

  // Login function
  const login = useCallback(async (credentials, options = {}) => {
    try {
      const result = await dispatch(loginUser(credentials));
      
      if (result.type === 'auth/loginUser/fulfilled') {
        const redirectPath = options.redirect || location.state?.from || '/';
        navigate(redirectPath, { replace: true });
        
        if (options.showSuccessToast !== false) {
          toast.success(`Welcome back, ${result.payload.user.firstName}!`);
        }
        
        return { success: true, user: result.payload.user };
      } else {
        return { success: false, error: result.payload };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  }, [dispatch, navigate, location.state?.from]);

  // Register function
  const register = useCallback(async (userData, options = {}) => {
    try {
      const result = await dispatch(registerUser(userData));
      
      if (result.type === 'auth/registerUser/fulfilled') {
        const redirectPath = options.redirect || '/login';
        navigate(redirectPath, { 
          replace: true,
          state: { 
            message: 'Registration successful! Please check your email for verification.',
            email: userData.email
          }
        });
        
        if (options.showSuccessToast !== false) {
          toast.success('Account created successfully! Check your email for verification.');
        }
        
        return { success: true };
      } else {
        return { success: false, error: result.payload };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  }, [dispatch, navigate]);

  // Logout function
  const logout = useCallback(async (options = {}) => {
    try {
      await dispatch(logoutUser());
      
      const redirectPath = options.redirect || '/';
      navigate(redirectPath, { replace: true });
      
      if (options.showSuccessToast !== false) {
        toast.success('Logged out successfully');
      }
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }, [dispatch, navigate]);

  // Clear authentication errors
  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  // Check if user has specific role
  const hasRole = useCallback((role) => {
    return user?.role === role || user?.roles?.includes(role);
  }, [user]);

  // Check if user has any of the specified roles
  const hasAnyRole = useCallback((roles) => {
    if (!Array.isArray(roles)) return false;
    return roles.some(role => hasRole(role));
  }, [hasRole]);

  // Check if user has permission
  const hasPermission = useCallback((permission) => {
    return user?.permissions?.includes(permission);
  }, [user]);

  // Check if account is verified
  const isVerified = useCallback(() => {
    return user?.verified || user?.emailVerified || false;
  }, [user]);

  // Get user initials for avatar
  const getUserInitials = useCallback(() => {
    if (!user) return '';
    const firstName = user.firstName || user.name?.split(' ')[0] || '';
    const lastName = user.lastName || user.name?.split(' ')[1] || '';
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  }, [user]);

  // Get user full name
  const getUserFullName = useCallback(() => {
    if (!user) return '';
    return user.fullName || `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.name || user.email;
  }, [user]);

  return {
    // State
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    isLocked,
    lockTime,
    
    // Actions
    login,
    register,
    logout,
    clearAuthError,
    
    // Utilities
    hasRole,
    hasAnyRole,
    hasPermission,
    isVerified,
    getUserInitials,
    getUserFullName
  };
};

// Hook for form authentication states
export const useAuthForm = (formType = 'login') => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [subscribeNewsletter, setSubscribeNewsletter] = useState(true);

  const toggleShowPassword = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  const toggleShowConfirmPassword = useCallback(() => {
    setShowConfirmPassword(prev => !prev);
  }, []);

  const resetForm = useCallback(() => {
    setShowPassword(false);
    setShowConfirmPassword(false);
    setRememberMe(false);
    if (formType === 'register') {
      setAgreeToTerms(false);
      setSubscribeNewsletter(true);
    }
  }, [formType]);

  return {
    showPassword,
    showConfirmPassword,
    rememberMe,
    agreeToTerms,
    subscribeNewsletter,
    toggleShowPassword,
    toggleShowConfirmPassword,
    setRememberMe,
    setAgreeToTerms,
    setSubscribeNewsletter,
    resetForm
  };
};

// Hook for social authentication
export const useSocialAuth = () => {
  const [socialLoading, setSocialLoading] = useState({});
  const { login } = useAuth();

  const handleSocialLogin = useCallback(async (provider, options = {}) => {
    setSocialLoading(prev => ({ ...prev, [provider]: true }));
    
    try {
      // In a real app, this would integrate with OAuth providers
      // For now, we'll simulate the process
      
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API delay
      
      // Mock social login success
      const mockSocialUser = {
        email: `user@${provider}.com`,
        password: 'social_login_token', // This would be handled differently in real app
        socialProvider: provider
      };
      
      const result = await login(mockSocialUser, { 
        ...options, 
        showSuccessToast: false 
      });
      
      if (result.success) {
        toast.success(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login successful!`);
      } else {
        toast.error(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login failed. Please try again.`);
      }
      
      return result;
      
    } catch (error) {
      toast.error(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login failed. Please try again.`);
      return { success: false, error: error.message };
    } finally {
      setSocialLoading(prev => ({ ...prev, [provider]: false }));
    }
  }, [login]);

  return {
    socialLoading,
    handleSocialLogin
  };
};

// Hook for password reset functionality
export const usePasswordReset = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [sentEmail, setSentEmail] = useState('');

  const sendResetEmail = useCallback(async (email) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSentEmail(email);
      setEmailSent(true);
      toast.success('Password reset instructions sent to your email!');
      
      return { success: true };
    } catch (error) {
      toast.error('Failed to send reset instructions. Please try again.');
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resetPassword = useCallback(async (token, newPassword) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Password reset successfully!');
      
      return { success: true };
    } catch (error) {
      toast.error('Failed to reset password. Please try again.');
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const resendResetEmail = useCallback(async () => {
    if (!sentEmail) return;
    
    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Email resent successfully!');
      return { success: true };
    } catch (error) {
      toast.error('Failed to resend email. Please try again.');
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }, [sentEmail]);

  return {
    isLoading,
    emailSent,
    sentEmail,
    sendResetEmail,
    resetPassword,
    resendResetEmail
  };
};

// Hook for email verification
export const useEmailVerification = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState(null);

  const verifyEmail = useCallback(async (token) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock verification result
      const random = Math.random();
      if (random > 0.8) {
        setVerificationStatus('expired');
      } else if (random > 0.1) {
        setVerificationStatus('success');
        toast.success('Email verified successfully!');
      } else {
        setVerificationStatus('error');
      }
      
      return { success: verificationStatus === 'success' };
    } catch (error) {
      setVerificationStatus('error');
      toast.error('Failed to verify email');
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }, [verificationStatus]);

  const resendVerification = useCallback(async (email) => {
    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Verification email sent successfully!');
      return { success: true };
    } catch (error) {
      toast.error('Failed to resend verification email');
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    isLoading,
    verificationStatus,
    verifyEmail,
    resendVerification
  };
};

// Hook for protected route logic
export const useProtectedRoute = (requiredRole = null, requiredPermission = null) => {
  const { isAuthenticated, isLoading, user, hasRole, hasPermission } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        // Redirect to login with return path
        navigate('/login', { 
          state: { from: location.pathname },
          replace: true 
        });
        return;
      }

      if (requiredRole && !hasRole(requiredRole)) {
        // Redirect to unauthorized page or home
        navigate('/', { replace: true });
        toast.error('You do not have permission to access this page');
        return;
      }

      if (requiredPermission && !hasPermission(requiredPermission)) {
        // Redirect to unauthorized page or home
        navigate('/', { replace: true });
        toast.error('You do not have permission to access this page');
        return;
      }
    }
  }, [
    isAuthenticated, 
    isLoading, 
    user, 
    requiredRole, 
    requiredPermission, 
    navigate, 
    location.pathname, 
    hasRole, 
    hasPermission
  ]);

  return {
    isAuthenticated,
    isLoading,
    user,
    hasAccess: isAuthenticated && 
               (!requiredRole || hasRole(requiredRole)) && 
               (!requiredPermission || hasPermission(requiredPermission))
  };
};

export default {
  useAuth,
  useAuthForm,
  useSocialAuth,
  usePasswordReset,
  useEmailVerification,
  useProtectedRoute
};