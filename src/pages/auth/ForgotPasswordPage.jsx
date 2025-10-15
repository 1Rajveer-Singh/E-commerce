import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { Mail, ArrowLeft, ShoppingBag, Send, CheckCircle } from 'lucide-react';
import { 
  FormInput, 
  AuthFormContainer, 
  LoadingButton 
} from '../../components/auth/AuthComponents';

const schema = yup.object({
  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Email is required')
});

const ForgotPasswordPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [sentEmail, setSentEmail] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    getValues
  } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSentEmail(data.email);
      setEmailSent(true);
      toast.success('Password reset instructions sent to your email!');
      
    } catch (error) {
      toast.error('Failed to send reset instructions. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendEmail = async () => {
    setIsLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Email resent successfully!');
    } catch (error) {
      toast.error('Failed to resend email. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Reset Password - Elecxo</title>
        <meta name="description" content="Reset your Elecxo account password. Enter your email to receive password reset instructions." />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-100">
        <AuthFormContainer
          title={emailSent ? "Check your email" : "Forgot your password?"}
          subtitle={emailSent ? "We've sent password reset instructions" : "No worries! Enter your email and we'll send you reset instructions."}
          className="max-w-md"
        >
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center space-x-2">
              <ShoppingBag className="w-8 h-8 text-primary-600" />
              <span className="text-3xl font-bold text-primary-600">Elecxo</span>
            </Link>
          </div>

          {!emailSent ? (
            <>
              {/* Form */}
              <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                <FormInput
                  {...register('email')}
                  type="email"
                  label="Email Address"
                  placeholder="Enter your email address"
                  icon={Mail}
                  error={errors.email?.message}
                  required
                  autoComplete="email"
                />

                <LoadingButton
                  type="submit"
                  isLoading={isLoading}
                  loadingText="Sending instructions..."
                  className="mt-6"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send reset instructions
                </LoadingButton>
              </form>

              {/* Back to login */}
              <div className="text-center mt-6">
                <Link
                  to="/login"
                  className="inline-flex items-center text-sm text-gray-600 hover:text-primary-600 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 mr-1" />
                  Back to sign in
                </Link>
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
                    We've sent password reset instructions to:
                  </p>
                  <p className="font-medium text-gray-900 bg-gray-50 px-4 py-2 rounded-lg">
                    {sentEmail}
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="text-sm text-gray-600">
                    Click the link in the email to reset your password. 
                    If you don't see the email, check your spam folder.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={handleResendEmail}
                      disabled={isLoading}
                      className="flex-1 px-4 py-2 text-sm text-primary-600 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors disabled:opacity-50"
                    >
                      Resend email
                    </button>
                    
                    <Link
                      to="/login"
                      className="flex-1 px-4 py-2 text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-center"
                    >
                      Back to sign in
                    </Link>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Help text */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h4 className="text-sm font-medium text-blue-900 mb-2">Need help?</h4>
            <p className="text-sm text-blue-700">
              If you're having trouble, contact our support team at{' '}
              <a href="mailto:support@elecxo.com" className="font-medium underline">
                support@elecxo.com
              </a>
            </p>
          </div>
        </AuthFormContainer>
      </div>
    </>
  );
};

export default ForgotPasswordPage;