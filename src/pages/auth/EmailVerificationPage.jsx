import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { CheckCircle, AlertCircle, Mail, ShoppingBag } from 'lucide-react';
import { AuthFormContainer, LoadingButton } from '../../components/auth/AuthComponents';

const EmailVerificationPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [verificationStatus, setVerificationStatus] = useState(null); // null, 'success', 'error', 'expired'
  const [isResending, setIsResending] = useState(false);
  
  const { token } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    // Verify email token
    const verifyEmail = async () => {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Mock verification - in real app, this would be an API call
        if (token && token.length > 10) {
          // Simulate different scenarios
          const random = Math.random();
          if (random > 0.8) {
            setVerificationStatus('expired');
          } else if (random > 0.1) {
            setVerificationStatus('success');
            toast.success('Email verified successfully!');
          } else {
            setVerificationStatus('error');
          }
        } else {
          setVerificationStatus('error');
        }
      } catch (error) {
        setVerificationStatus('error');
        toast.error('Failed to verify email');
      } finally {
        setIsLoading(false);
      }
    };

    if (token) {
      verifyEmail();
    } else {
      setVerificationStatus('error');
      setIsLoading(false);
    }
  }, [token]);

  const handleResendVerification = async () => {
    setIsResending(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Verification email sent successfully!');
    } catch (error) {
      toast.error('Failed to resend verification email');
    } finally {
      setIsResending(false);
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Verifying your email...</p>
        </div>
      );
    }

    switch (verificationStatus) {
      case 'success':
        return (
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Email Verified Successfully!
            </h3>
            
            <p className="text-gray-600 mb-6">
              Your email has been verified. You can now access all features of your Elecxo account.
            </p>
            
            <div className="space-y-3">
              <Link
                to="/login"
                className="block w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                Continue to Sign In
              </Link>
              
              <Link
                to="/"
                className="block w-full px-4 py-3 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Go to Homepage
              </Link>
            </div>
            
            <div className="mt-6 p-4 bg-green-50 rounded-lg">
              <h4 className="text-sm font-medium text-green-900 mb-2">🎉 Welcome to Elecxo!</h4>
              <p className="text-sm text-green-700">
                Enjoy exclusive deals, personalized recommendations, and premium shopping experience.
              </p>
            </div>
          </div>
        );

      case 'expired':
        return (
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-6">
              <AlertCircle className="w-8 h-8 text-yellow-600" />
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Verification Link Expired
            </h3>
            
            <p className="text-gray-600 mb-6">
              This email verification link has expired. Please request a new verification email.
            </p>
            
            <div className="space-y-3">
              <LoadingButton
                onClick={handleResendVerification}
                isLoading={isResending}
                loadingText="Sending..."
                className="bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500"
              >
                <Mail className="w-4 h-4 mr-2" />
                Resend Verification Email
              </LoadingButton>
              
              <Link
                to="/login"
                className="block w-full px-4 py-3 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Back to Sign In
              </Link>
            </div>
          </div>
        );

      case 'error':
      default:
        return (
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-6">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Verification Failed
            </h3>
            
            <p className="text-gray-600 mb-6">
              We couldn't verify your email address. The verification link may be invalid or expired.
            </p>
            
            <div className="space-y-3">
              <LoadingButton
                onClick={handleResendVerification}
                isLoading={isResending}
                loadingText="Sending..."
                className="bg-red-600 hover:bg-red-700 focus:ring-red-500"
              >
                <Mail className="w-4 h-4 mr-2" />
                Resend Verification Email
              </LoadingButton>
              
              <Link
                to="/register"
                className="block w-full px-4 py-3 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Create New Account
              </Link>
              
              <Link
                to="/login"
                className="block w-full px-4 py-3 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Back to Sign In
              </Link>
            </div>
          </div>
        );
    }
  };

  const getPageTitle = () => {
    switch (verificationStatus) {
      case 'success':
        return 'Email Verified - Elecxo';
      case 'expired':
        return 'Link Expired - Elecxo';
      case 'error':
        return 'Verification Failed - Elecxo';
      default:
        return 'Verify Email - Elecxo';
    }
  };

  const getBackgroundColor = () => {
    switch (verificationStatus) {
      case 'success':
        return 'from-green-50 to-emerald-100';
      case 'expired':
        return 'from-yellow-50 to-orange-100';
      case 'error':
        return 'from-red-50 to-pink-100';
      default:
        return 'from-blue-50 to-indigo-100';
    }
  };

  return (
    <>
      <Helmet>
        <title>{getPageTitle()}</title>
        <meta name="description" content="Verify your Elecxo account email address to activate your account and access all features." />
      </Helmet>

      <div className={`min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br ${getBackgroundColor()}`}>
        <AuthFormContainer
          title="Email Verification"
          subtitle=""
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center space-x-2">
              <ShoppingBag className="w-8 h-8 text-primary-600" />
              <span className="text-3xl font-bold text-primary-600">Elecxo</span>
            </Link>
          </div>

          {renderContent()}

          {/* Help Section */}
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">Need Help?</h4>
            <p className="text-sm text-gray-600 mb-3">
              If you're having trouble with email verification, our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 text-sm">
              <a
                href="mailto:support@elecxo.com"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                support@elecxo.com
              </a>
              <span className="hidden sm:inline text-gray-400">•</span>
              <a
                href="tel:+1234567890"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                +1 (234) 567-8900
              </a>
            </div>
          </div>
        </AuthFormContainer>
      </div>
    </>
  );
};

export default EmailVerificationPage;