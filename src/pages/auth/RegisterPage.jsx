import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { 
  User, 
  Mail, 
  Lock, 
  ShoppingBag, 
  Shield, 
  Gift, 
  Star, 
  CheckCircle,
  Phone
} from 'lucide-react';
import { registerUser, clearError } from '../../store/slices/authSlice';
import { 
  FormInput, 
  FormCheckbox, 
  SocialLoginButton, 
  AuthFormContainer, 
  LoadingButton,
  PasswordStrength 
} from '../../components/auth/AuthComponents';

const schema = yup.object({
  firstName: yup
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters')
    .required('First name is required'),
  lastName: yup
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters')
    .required('Last name is required'),
  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  phone: yup
    .string()
    .matches(/^[\+]?[1-9][\d]{0,15}$/, 'Please enter a valid phone number')
    .optional(),
  password: yup
    .string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, 
      'Password must contain uppercase, lowercase, number and special character')
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Please confirm your password'),
  agreeToTerms: yup
    .boolean()
    .oneOf([true], 'You must agree to the terms and conditions'),
  subscribeNewsletter: yup
    .boolean()
});

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [socialLoading, setSocialLoading] = useState({});
  const [currentPassword, setCurrentPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { isLoading, error, isAuthenticated } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false,
      subscribeNewsletter: true
    }
  });

  const watchedPassword = watch('password', '');

  useEffect(() => {
    setCurrentPassword(watchedPassword);
  }, [watchedPassword]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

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
    try {
      const registrationData = {
        ...data,
        fullName: `${data.firstName} ${data.lastName}`
      };
      
      const result = await dispatch(registerUser(registrationData));
      if (result.type === 'auth/registerUser/fulfilled') {
        toast.success('Account created successfully! Please check your email for verification.');
        navigate('/login', { 
          state: { 
            from: '/',
            message: 'Please check your email to verify your account before signing in.' 
          }
        });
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
      
      toast.success(`${provider.charAt(0).toUpperCase() + provider.slice(1)} registration successful!`);
      navigate('/');
      
    } catch (error) {
      toast.error(`${provider.charAt(0).toUpperCase() + provider.slice(1)} registration failed. Please try again.`);
    } finally {
      setSocialLoading(prev => ({ ...prev, [provider]: false }));
    }
  };

  const handleDemoSignup = () => {
    reset({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '+1234567890',
      password: 'Demo123!',
      confirmPassword: 'Demo123!',
      agreeToTerms: true,
      subscribeNewsletter: true
    });
    toast.info('Demo registration data loaded. Click Create Account to continue.');
  };

  return (
    <>
      <Helmet>
        <title>Create Account - Elecxo</title>
        <meta name="description" content="Create your Elecxo account to access exclusive deals, personalized recommendations, and seamless shopping experience." />
      </Helmet>

      <div className="min-h-screen flex">
        {/* Left Side - Benefits */}
        <div className="hidden lg:block lg:w-1/2 bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-800 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-black bg-opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 75% 75%, white 2px, transparent 2px)`,
              backgroundSize: '60px 60px',
              opacity: 0.1
            }}></div>
          </div>
          
          <div className="relative h-full flex items-center justify-center p-12">
            <div className="text-center text-white max-w-md">
              <div className="mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white bg-opacity-20 rounded-full mb-6">
                  <Gift className="w-10 h-10 text-white" />
                </div>
              </div>
              
              <h3 className="text-3xl font-bold mb-6">
                Join the Elecxo Family
              </h3>
              
              <p className="text-emerald-100 text-lg mb-8 leading-relaxed">
                Create your account and unlock exclusive benefits, personalized recommendations, and premium shopping experience.
              </p>
              
              {/* Benefits List */}
              <div className="space-y-4 text-left">
                <div className="flex items-center text-emerald-100">
                  <Gift className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span>Welcome bonus & exclusive deals</span>
                </div>
                <div className="flex items-center text-emerald-100">
                  <Star className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span>Personalized recommendations</span>
                </div>
                <div className="flex items-center text-emerald-100">
                  <CheckCircle className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span>Order tracking & history</span>
                </div>
                <div className="flex items-center text-emerald-100">
                  <Shield className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span>Secure payment & data protection</span>
                </div>
              </div>
              
              {/* New Member Offer */}
              <div className="mt-10 p-4 bg-white bg-opacity-10 rounded-lg border border-white border-opacity-20">
                <div className="text-yellow-300 font-semibold mb-1">🎉 New Member Offer</div>
                <div className="text-sm text-emerald-100">Get 10% off your first purchase!</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-white relative overflow-y-auto">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-white opacity-60"></div>
          
          <AuthFormContainer
            title="Create your account"
            subtitle="Join thousands of satisfied customers today"
            className="relative z-10 py-12"
          >
            {/* Logo */}
            <div className="text-center mb-8">
              <Link to="/" className="inline-flex items-center space-x-2">
                <ShoppingBag className="w-8 h-8 text-emerald-600" />
                <span className="text-3xl font-bold text-emerald-600">Elecxo</span>
              </Link>
            </div>

            {/* Demo Signup */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Gift className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-sm font-medium text-blue-900">Quick Demo</span>
                </div>
                <button
                  type="button"
                  onClick={handleDemoSignup}
                  className="text-sm text-blue-700 hover:text-blue-800 font-medium"
                >
                  Load Demo Data
                </button>
              </div>
            </div>

            {/* Form */}
            <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
              {/* Name Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormInput
                  {...register('firstName')}
                  type="text"
                  label="First Name"
                  placeholder="John"
                  icon={User}
                  error={errors.firstName?.message}
                  required
                  autoComplete="given-name"
                />

                <FormInput
                  {...register('lastName')}
                  type="text"
                  label="Last Name"
                  placeholder="Doe"
                  icon={User}
                  error={errors.lastName?.message}
                  required
                  autoComplete="family-name"
                />
              </div>

              <FormInput
                {...register('email')}
                type="email"
                label="Email Address"
                placeholder="john.doe@example.com"
                icon={Mail}
                error={errors.email?.message}
                required
                autoComplete="email"
              />

              <FormInput
                {...register('phone')}
                type="tel"
                label="Phone Number"
                placeholder="+1 (555) 123-4567"
                icon={Phone}
                error={errors.phone?.message}
                autoComplete="tel"
              />

              <FormInput
                {...register('password')}
                type="password"
                label="Password"
                placeholder="Create a strong password"
                icon={Lock}
                error={errors.password?.message}
                required
                autoComplete="new-password"
                showPasswordToggle
                showPassword={showPassword}
                onPasswordToggle={() => setShowPassword(!showPassword)}
              />

              <PasswordStrength password={currentPassword} />

              <FormInput
                {...register('confirmPassword')}
                type="password"
                label="Confirm Password"
                placeholder="Confirm your password"
                icon={Lock}
                error={errors.confirmPassword?.message}
                required
                autoComplete="new-password"
                showPasswordToggle
                showPassword={showConfirmPassword}
                onPasswordToggle={() => setShowConfirmPassword(!showConfirmPassword)}
              />

              <div className="space-y-4">
                <FormCheckbox
                  {...register('agreeToTerms')}
                  label={
                    <span className="text-sm">
                      I agree to the{' '}
                      <Link to="/terms" className="text-emerald-600 hover:text-emerald-700 font-medium">
                        Terms of Service
                      </Link>
                      {' '}and{' '}
                      <Link to="/privacy" className="text-emerald-600 hover:text-emerald-700 font-medium">
                        Privacy Policy
                      </Link>
                    </span>
                  }
                  error={errors.agreeToTerms?.message}
                />

                <FormCheckbox
                  {...register('subscribeNewsletter')}
                  label="Subscribe to newsletter for exclusive deals and updates"
                />
              </div>

              <LoadingButton
                type="submit"
                isLoading={isLoading}
                loadingText="Creating account..."
                className="mt-6 bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500"
              >
                Create your account
              </LoadingButton>
            </form>

            {/* Divider */}
            <div className="relative mt-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500 font-medium">Or sign up with</span>
              </div>
            </div>

            {/* Social Login */}
            <div className="mt-6 space-y-3">
              <SocialLoginButton
                provider="google"
                onClick={() => handleSocialLogin('google')}
                isLoading={socialLoading.google}
              />
              <SocialLoginButton
                provider="facebook"
                onClick={() => handleSocialLogin('facebook')}
                isLoading={socialLoading.facebook}
              />
              <SocialLoginButton
                provider="github"
                onClick={() => handleSocialLogin('github')}
                isLoading={socialLoading.github}
              />
            </div>

            {/* Sign in link */}
            <div className="text-center mt-8">
              <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-medium text-emerald-600 hover:text-emerald-500 transition-colors"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </AuthFormContainer>
        </div>
      </div>
    </>
  );
};

export default RegisterPage;