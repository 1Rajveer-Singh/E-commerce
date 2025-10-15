import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { Lock, CheckCircle, AlertCircle, ShoppingBag } from 'lucide-react';
import { 
  FormInput, 
  AuthFormContainer, 
  LoadingButton,
  PasswordStrength 
} from '../../components/auth/AuthComponents';

const schema = yup.object({
  password: yup
    .string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, 
      'Password must contain uppercase, lowercase, number and special character')
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Please confirm your password')
});

const ResetPasswordPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isValidToken, setIsValidToken] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  
  const { token } = useParams();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch
  } = useForm({
    resolver: yupResolver(schema)
  });

  const watchedPassword = watch('password', '');

  useEffect(() => {
    setCurrentPassword(watchedPassword);
  }, [watchedPassword]);

  useEffect(() => {
    // Validate reset token
    const validateToken = async () => {
      try {
        // Simulate API call to validate token
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock validation - in real app, this would be an API call
        if (token && token.length > 10) {
          setIsValidToken(true);
        } else {
          setIsValidToken(false);
          toast.error('Invalid or expired reset token');
        }
      } catch (error) {
        setIsValidToken(false);
        toast.error('Failed to validate reset token');
      }
    };

    validateToken();
  }, [token]);

  const onSubmit = async (data) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setIsSuccess(true);
      toast.success('Password reset successfully!');
      
      // Redirect to login after delay
      setTimeout(() => {
        navigate('/login', {
          state: { message: 'Password reset successful. Please sign in with your new password.' }
        });
      }, 3000);
      
    } catch (error) {
      toast.error('Failed to reset password. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isValidToken === null) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Validating reset token...</p>
        </div>
      </div>
    );
  }

  if (isValidToken === false) {
    return (
      <>
        <Helmet>
          <title>Invalid Reset Link - Elecxo</title>
        </Helmet>
        
        <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-red-50 to-pink-100">
          <AuthFormContainer
            title="Invalid Reset Link"
            subtitle="This password reset link is invalid or has expired"
          >
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-6">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
              
              <p className="text-gray-600 mb-6">
                The password reset link you clicked is either invalid or has expired. 
                Please request a new password reset.
              </p>
              
              <div className="space-y-3">
                <Link
                  to="/forgot-password"
                  className="block w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Request new reset link
                </Link>
                
                <Link
                  to="/login"
                  className="block w-full px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Back to sign in
                </Link>
              </div>
            </div>
          </AuthFormContainer>
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Reset Password - Elecxo</title>
        <meta name="description" content="Create a new password for your Elecxo account." />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-emerald-100">
        <AuthFormContainer
          title={isSuccess ? "Password Reset Successful!" : "Create New Password"}
          subtitle={isSuccess ? "You can now sign in with your new password" : "Please enter your new password below"}
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center space-x-2">
              <ShoppingBag className="w-8 h-8 text-primary-600" />
              <span className="text-3xl font-bold text-primary-600">Elecxo</span>
            </Link>
          </div>

          {!isSuccess ? (
            <>
              {/* Form */}
              <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                <FormInput
                  {...register('password')}
                  type="password"
                  label="New Password"
                  placeholder="Enter your new password"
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
                  label="Confirm New Password"
                  placeholder="Confirm your new password"
                  icon={Lock}
                  error={errors.confirmPassword?.message}
                  required
                  autoComplete="new-password"
                  showPasswordToggle
                  showPassword={showConfirmPassword}
                  onPasswordToggle={() => setShowConfirmPassword(!showConfirmPassword)}
                />

                <LoadingButton
                  type="submit"
                  isLoading={isLoading}
                  loadingText="Resetting password..."
                  className="mt-6"
                >
                  Reset Password
                </LoadingButton>
              </form>

              {/* Security Notice */}
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="text-sm font-medium text-blue-900 mb-2">Security Tips</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Use a unique password for your Elecxo account</li>
                  <li>• Include a mix of letters, numbers, and symbols</li>
                  <li>• Avoid using personal information</li>
                  <li>• Consider using a password manager</li>
                </ul>
              </div>
            </>
          ) : (
            <>
              {/* Success State */}
              <div className="text-center">
                <div className="mx-auto flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                
                <div className="mb-6">
                  <p className="text-gray-600 mb-4">
                    Your password has been successfully reset. You can now sign in with your new password.
                  </p>
                </div>

                <div className="space-y-3">
                  <Link
                    to="/login"
                    className="block w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Continue to Sign In
                  </Link>
                  
                  <p className="text-sm text-gray-500">
                    Redirecting to sign in page in a few seconds...
                  </p>
                </div>
              </div>
            </>
          )}
        </AuthFormContainer>
      </div>
    </>
  );
};

export default ResetPasswordPage;