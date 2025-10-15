import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { Mail, Lock, ShoppingBag, Shield, Zap, Users } from 'lucide-react';
import { loginUser, clearError } from '../../store/slices/authSlice';
import { 
  FormInput, 
  FormCheckbox, 
  SocialLoginButton, 
  AuthFormContainer, 
  LoadingButton 
} from '../../components/auth/AuthComponents';

const schema = yup.object({
  email: yup
    .string()
    .email('Please enter a valid email')
    .required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [socialLoading, setSocialLoading] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  
  const { isLoading, error, isAuthenticated, isLocked, lockTime } = useSelector((state) => state.auth);
  
  const from = location.state?.from || '/';

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  const onSubmit = async (data) => {
    if (isLocked) {
      const remainingTime = Math.ceil((lockTime - Date.now()) / 60000);
      toast.error(`Account locked. Try again in ${remainingTime} minutes.`);
      return;
    }

    try {
      const result = await dispatch(loginUser(data));
      if (result.type === 'auth/loginUser/fulfilled') {
        toast.success('Login successful!');
        navigate(from, { replace: true });
      }
    } catch (error) {
      // Error is handled by the slice and displayed via useEffect
    }
  };

  const handleSocialLogin = async (provider) => {
    setSocialLoading(prev => ({ ...prev, [provider]: true }));
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock successful social login
      const mockSocialUser = {
        id: `social_${provider}_123`,
        firstName: 'John',
        lastName: 'Doe',
        email: `john.doe@${provider}.com`,
        avatar: `https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff`,
        provider,
        verified: true
      };
      
      // In real app, this would be handled by the social login flow
      toast.success(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login successful!`);
      
      // Simulate dispatching login success
      // dispatch(loginSuccess({ user: mockSocialUser, token: 'mock_token' }));
      
    } catch (error) {
      toast.error(`${provider.charAt(0).toUpperCase() + provider.slice(1)} login failed. Please try again.`);
    } finally {
      setSocialLoading(prev => ({ ...prev, [provider]: false }));
    }
  };

  const handleDemoLogin = () => {
    reset({
      email: 'demo@elecxo.com',
      password: 'demo123'
    });
    toast('Demo credentials loaded. Click Sign In to continue.', {
      icon: 'ℹ️',
      duration: 3000,
    });
  };

  return (
    <>
      <Helmet>
        <title>Login - Elecxo</title>
        <meta name="description" content="Login to your Elecxo account to access personalized recommendations, order history, and exclusive deals." />
      </Helmet>

      <div className="min-h-screen flex">
        {/* Left Side - Form */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-white relative">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-white opacity-60"></div>
          
          <AuthFormContainer
            title="Welcome back"
            subtitle="Sign in to your account to continue shopping"
            className="relative z-10"
          >
            {/* Logo */}
            <div className="text-center mb-8">
              <Link to="/" className="inline-flex items-center space-x-2">
                <ShoppingBag className="w-8 h-8 text-primary-600" />
                <span className="text-3xl font-bold text-primary-600">Elecxo</span>
              </Link>
            </div>

            {/* Lock Message */}
            {isLocked && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <div className="flex items-start">
                  <Shield className="w-5 h-5 text-red-400 mr-3 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-red-700">
                    Account temporarily locked due to multiple failed login attempts. 
                    Please try again in {Math.ceil((lockTime - Date.now()) / 60000)} minutes.
                  </div>
                </div>
              </div>
            )}

            {/* Demo Login */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Zap className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-sm font-medium text-blue-900">Quick Demo</span>
                </div>
                <button
                  type="button"
                  onClick={handleDemoLogin}
                  className="bg-white text-sm text-blue-700 hover:text-blue-800 font-medium"
                >
                  Load Demo Account
                </button>
              </div>
            </div>

            {/* Form */}
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
              <FormInput
                {...register('email')}
                type="email"
                label="Email address"
                placeholder="Enter your email address"
                icon={Mail}
                error={errors.email?.message}
                required
                autoComplete="email"
              />

              <FormInput
                {...register('password')}
                type="password"
                label="Password"
                placeholder="Enter your password"
                icon={Lock}
                error={errors.password?.message}
                required
                autoComplete="current-password"
                showPasswordToggle
                showPassword={showPassword}
                onPasswordToggle={() => setShowPassword(!showPassword)}
              />

              {/* Remember me & Forgot password */}
              <div className="flex items-center justify-between">
                <FormCheckbox
                  label="Remember me"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />

                <Link
                  to="/forgot-password"
                  className="text-sm text-primary-600 hover:text-primary-500 font-medium transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              <LoadingButton
                type="submit"
                isLoading={isLoading}
                disabled={isLocked}
                loadingText="Signing in..."
                className="mt-6"
              >
                Sign in to your account
              </LoadingButton>
            </form>

            {/* Divider */}
            <div className="relative mt-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500 font-medium">Or continue with</span>
              </div>
            </div>

            {/* Social Login */}
            <div className="mt-6 space-y-3">
              <SocialLoginButton
                provider="google"
                onClick={() => handleSocialLogin('google')}
                isLoading={socialLoading.google}
                disabled={isLocked}
              />
              <SocialLoginButton
                provider="facebook"
                onClick={() => handleSocialLogin('facebook')}
                isLoading={socialLoading.facebook}
                disabled={isLocked}
              />
              <SocialLoginButton
                provider="github"
                onClick={() => handleSocialLogin('github')}
                isLoading={socialLoading.github}
                disabled={isLocked}
              />
            </div>

            {/* Sign up link */}
            <div className="text-center mt-8">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <Link
                  to="/register"
                  className="font-medium text-primary-600 hover:text-primary-500 transition-colors"
                >
                  Create your account
                </Link>
              </p>
            </div>
          </AuthFormContainer>
        </div>

        {/* Right Side - Benefits */}
        <div className="hidden lg:block lg:w-1/2 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-black bg-opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, white 2px, transparent 2px)`,
              backgroundSize: '50px 50px',
              opacity: 0.1
            }}></div>
          </div>
          
          <div className="relative h-full flex items-center justify-center p-12">
            <div className="text-center text-white max-w-md">
              <div className="mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white bg-opacity-20 rounded-full mb-6">
                  <ShoppingBag className="w-10 h-10 text-white" />
                </div>
              </div>
              
              <h3 className="text-3xl font-bold mb-6">
                Welcome to Elecxo
              </h3>
              
              <p className="text-primary-100 text-lg mb-8 leading-relaxed">
                Join thousands of satisfied customers who trust us for the latest electronics and premium shopping experience.
              </p>
              
              {/* Feature List */}
              <div className="space-y-4 text-left">
                <div className="flex items-center text-primary-100">
                  <Shield className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span>Secure & encrypted transactions</span>
                </div>
                <div className="flex items-center text-primary-100">
                  <Zap className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span>Lightning-fast delivery</span>
                </div>
                <div className="flex items-center text-primary-100">
                  <Users className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span>24/7 customer support</span>
                </div>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 mt-10 pt-8 border-t border-primary-500 border-opacity-30">
                <div>
                  <div className="text-2xl font-bold">50K+</div>
                  <div className="text-primary-200 text-sm">Happy Customers</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">99.9%</div>
                  <div className="text-primary-200 text-sm">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;