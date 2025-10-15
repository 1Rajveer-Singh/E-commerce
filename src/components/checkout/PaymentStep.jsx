import React, { useState } from 'react';
import { 
  CreditCardIcon,
  LockClosedIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

const PaymentStep = ({ formData, updateFormData, updateNestedFormData, onNext, onPrev, processing, onPlaceOrder }) => {
  const [cardErrors, setCardErrors] = useState({});

  const paymentMethods = [
    {
      id: 'card',
      name: 'Credit or Debit Card',
      icon: CreditCardIcon,
      description: 'Visa, Mastercard, American Express, Discover'
    },
    {
      id: 'paypal',
      name: 'PayPal',
      icon: () => (
        <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
          <span className="text-white text-xs font-bold">PP</span>
        </div>
      ),
      description: 'Pay with your PayPal account'
    },
    {
      id: 'apple_pay',
      name: 'Apple Pay',
      icon: () => (
        <div className="w-6 h-6 bg-black rounded flex items-center justify-center">
          <span className="text-white text-xs">🍎</span>
        </div>
      ),
      description: 'Pay with Touch ID or Face ID'
    }
  ];

  const formatCardNumber = (value) => {
    // Remove all non-digit characters
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    // Add spaces every 4 digits
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const validateCardNumber = (cardNumber) => {
    const cleaned = cardNumber.replace(/\s/g, '');
    if (cleaned.length < 13 || cleaned.length > 19) {
      return 'Invalid card number';
    }
    
    // Luhn algorithm for basic validation
    let sum = 0;
    let shouldDouble = false;
    for (let i = cleaned.length - 1; i >= 0; i--) {
      let digit = parseInt(cleaned.charAt(i));
      if (shouldDouble) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
      shouldDouble = !shouldDouble;
    }
    
    if (sum % 10 !== 0) {
      return 'Invalid card number';
    }
    
    return null;
  };

  const validateExpiryDate = (month, year) => {
    if (!month || !year) return 'Required';
    
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1;
    
    const expYear = parseInt('20' + year);
    const expMonth = parseInt(month);
    
    if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
      return 'Card has expired';
    }
    
    return null;
  };

  const getCardType = (cardNumber) => {
    const cleaned = cardNumber.replace(/\s/g, '');
    
    if (cleaned.match(/^4/)) return 'visa';
    if (cleaned.match(/^5[1-5]/)) return 'mastercard';
    if (cleaned.match(/^3[47]/)) return 'amex';
    if (cleaned.match(/^6011/)) return 'discover';
    
    return 'unknown';
  };

  const handleCardNumberChange = (value) => {
    const formatted = formatCardNumber(value);
    updateNestedFormData('payment', 'cardNumber', formatted);
    
    const error = validateCardNumber(formatted);
    setCardErrors(prev => ({
      ...prev,
      cardNumber: error
    }));
  };

  const handleExpiryChange = (field, value) => {
    updateNestedFormData('payment', field, value);
    
    const month = field === 'expiryMonth' ? value : formData.payment.expiryMonth;
    const year = field === 'expiryYear' ? value : formData.payment.expiryYear;
    
    const error = validateExpiryDate(month, year);
    setCardErrors(prev => ({
      ...prev,
      expiry: error
    }));
  };

  const months = Array.from({ length: 12 }, (_, i) => {
    const month = (i + 1).toString().padStart(2, '0');
    return { value: month, label: month };
  });

  const years = Array.from({ length: 20 }, (_, i) => {
    const year = (new Date().getFullYear() + i).toString().slice(-2);
    return { value: year, label: year };
  });

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-900 mb-6">
        Payment Information
      </h2>

      {/* Payment Method Selection */}
      <div className="mb-8">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Payment Method</h3>
        <div className="space-y-3">
          {paymentMethods.map((method) => (
            <div
              key={method.id}
              className={`border-2 rounded-lg p-4 cursor-pointer transition-colors duration-200 ${
                formData.payment.method === method.id
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => updateNestedFormData('payment', 'method', method.id)}
            >
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.id}
                  checked={formData.payment.method === method.id}
                  onChange={() => updateNestedFormData('payment', 'method', method.id)}
                  className="text-blue-600"
                />
                <method.icon className="w-6 h-6 text-gray-600" />
                <div>
                  <h4 className="font-medium text-gray-900">{method.name}</h4>
                  <p className="text-sm text-gray-600">{method.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Credit Card Form */}
      {formData.payment.method === 'card' && (
        <div className="mb-8">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <LockClosedIcon className="h-5 w-5 text-green-600" />
              <span className="text-sm text-green-600 font-medium">
                Your payment information is encrypted and secure
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {/* Card Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Card Number *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.payment.cardNumber}
                    onChange={(e) => handleCardNumberChange(e.target.value)}
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 pr-12 ${
                      cardErrors.cardNumber
                        ? 'border-red-300 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-blue-500'
                    }`}
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                    {getCardType(formData.payment.cardNumber) === 'visa' && (
                      <div className="text-blue-600 text-xs font-bold">VISA</div>
                    )}
                    {getCardType(formData.payment.cardNumber) === 'mastercard' && (
                      <div className="text-red-600 text-xs font-bold">MC</div>
                    )}
                    {getCardType(formData.payment.cardNumber) === 'amex' && (
                      <div className="text-blue-600 text-xs font-bold">AMEX</div>
                    )}
                    {getCardType(formData.payment.cardNumber) === 'discover' && (
                      <div className="text-orange-600 text-xs font-bold">DISC</div>
                    )}
                  </div>
                </div>
                {cardErrors.cardNumber && (
                  <p className="mt-1 text-sm text-red-600">{cardErrors.cardNumber}</p>
                )}
              </div>

              <div className="grid grid-cols-3 gap-4">
                {/* Expiry Month */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Month *
                  </label>
                  <select
                    value={formData.payment.expiryMonth}
                    onChange={(e) => handleExpiryChange('expiryMonth', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      cardErrors.expiry
                        ? 'border-red-300 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-blue-500'
                    }`}
                  >
                    <option value="">MM</option>
                    {months.map((month) => (
                      <option key={month.value} value={month.value}>
                        {month.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Expiry Year */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Year *
                  </label>
                  <select
                    value={formData.payment.expiryYear}
                    onChange={(e) => handleExpiryChange('expiryYear', e.target.value)}
                    className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                      cardErrors.expiry
                        ? 'border-red-300 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-blue-500'
                    }`}
                  >
                    <option value="">YY</option>
                    {years.map((year) => (
                      <option key={year.value} value={year.value}>
                        {year.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* CVV */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CVV *
                  </label>
                  <input
                    type="text"
                    value={formData.payment.cvv}
                    onChange={(e) => updateNestedFormData('payment', 'cvv', e.target.value.replace(/\D/g, ''))}
                    placeholder="123"
                    maxLength="4"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {cardErrors.expiry && (
                <p className="text-sm text-red-600">{cardErrors.expiry}</p>
              )}

              {/* Name on Card */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Name on Card *
                </label>
                <input
                  type="text"
                  value={formData.payment.nameOnCard}
                  onChange={(e) => updateNestedFormData('payment', 'nameOnCard', e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PayPal */}
      {formData.payment.method === 'paypal' && (
        <div className="mb-8">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
            <div className="text-blue-800 mb-4">
              <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto flex items-center justify-center">
                <span className="text-white text-xl font-bold">PP</span>
              </div>
            </div>
            <h3 className="text-lg font-medium text-blue-900 mb-2">
              Pay with PayPal
            </h3>
            <p className="text-blue-700 text-sm mb-4">
              You'll be redirected to PayPal to complete your payment securely.
            </p>
            <div className="flex items-center justify-center space-x-2 text-sm text-blue-600">
              <ShieldCheckIcon className="h-4 w-4" />
              <span>Protected by PayPal Buyer Protection</span>
            </div>
          </div>
        </div>
      )}

      {/* Apple Pay */}
      {formData.payment.method === 'apple_pay' && (
        <div className="mb-8">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
            <div className="text-gray-800 mb-4">
              <div className="w-16 h-16 bg-black rounded-full mx-auto flex items-center justify-center">
                <span className="text-white text-2xl">🍎</span>
              </div>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Pay with Apple Pay
            </h3>
            <p className="text-gray-700 text-sm mb-4">
              Use Touch ID or Face ID to complete your payment quickly and securely.
            </p>
            <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
              <ShieldCheckIcon className="h-4 w-4" />
              <span>Your payment info is never stored or shared</span>
            </div>
          </div>
        </div>
      )}

      {/* Billing Address */}
      {formData.payment.method === 'card' && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Billing Address</h3>
          </div>

          <div className="mb-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.payment.billingAddressSame}
                onChange={(e) => updateNestedFormData('payment', 'billingAddressSame', e.target.checked)}
                className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
              />
              <span className="ml-2 text-sm text-gray-700">
                Same as shipping address
              </span>
            </label>
          </div>

          {!formData.payment.billingAddressSame && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    value={formData.payment.billingAddress.address}
                    onChange={(e) => updateNestedFormData('payment', 'billingAddress', 'address', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Apartment, suite, etc. (optional)
                  </label>
                  <input
                    type="text"
                    value={formData.payment.billingAddress.apartment}
                    onChange={(e) => updateNestedFormData('payment', 'billingAddress', 'apartment', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    value={formData.payment.billingAddress.city}
                    onChange={(e) => updateNestedFormData('payment', 'billingAddress', 'city', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    State *
                  </label>
                  <select
                    value={formData.payment.billingAddress.state}
                    onChange={(e) => updateNestedFormData('payment', 'billingAddress', 'state', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select State</option>
                    <option value="CA">California</option>
                    <option value="NY">New York</option>
                    <option value="TX">Texas</option>
                    <option value="FL">Florida</option>
                    {/* Add more states as needed */}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ZIP Code *
                  </label>
                  <input
                    type="text"
                    value={formData.payment.billingAddress.zipCode}
                    onChange={(e) => updateNestedFormData('payment', 'billingAddress', 'zipCode', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Country
                  </label>
                  <select
                    value={formData.payment.billingAddress.country}
                    onChange={(e) => updateNestedFormData('payment', 'billingAddress', 'country', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="United States">United States</option>
                    <option value="Canada">Canada</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Security Notice */}
      <div className="mb-8 bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <ShieldCheckIcon className="h-5 w-5 text-green-600 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-green-800">Secure Payment</h4>
            <p className="text-sm text-green-700 mt-1">
              Your payment information is encrypted with 256-bit SSL security. 
              We never store your complete credit card information.
            </p>
          </div>
        </div>
      </div>

      {/* Place Order Button */}
      <div className="flex justify-between items-center">
        <button
          onClick={onPrev}
          className="flex items-center space-x-2 px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Previous</span>
        </button>

        <button
          onClick={onPlaceOrder}
          disabled={processing}
          className="flex items-center space-x-2 bg-green-600 text-white px-8 py-3 rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 text-lg font-medium"
        >
          {processing ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Processing...</span>
            </>
          ) : (
            <>
              <LockClosedIcon className="h-5 w-5" />
              <span>Place Order</span>
            </>
          )}
        </button>
      </div>

      {/* Terms */}
      <div className="mt-4 text-center">
        <p className="text-xs text-gray-600">
          By placing your order, you agree to our{' '}
          <button className="text-blue-600 hover:text-blue-800 underline">
            Terms of Service
          </button>{' '}
          and{' '}
          <button className="text-blue-600 hover:text-blue-800 underline">
            Privacy Policy
          </button>
        </p>
      </div>
    </div>
  );
};

export default PaymentStep;