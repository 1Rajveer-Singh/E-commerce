import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  CreditCardIcon,
  LockClosedIcon,
  TruckIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  UserIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  GiftIcon
} from '@heroicons/react/24/outline';
import { useResponsive, TouchButton } from '../utils/responsive';
import toast from 'react-hot-toast';

const MobileCheckout = () => {
  const navigate = useNavigate();
  const { isMobile, isTablet } = useResponsive();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderSummaryExpanded, setOrderSummaryExpanded] = useState(false);

  // Form data
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    address2: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US'
  });

  const [billingInfo, setBillingInfo] = useState({
    sameAsShipping: true,
    firstName: '',
    lastName: '',
    address: '',
    address2: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US'
  });

  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    saveCard: false
  });

  const [shippingMethod, setShippingMethod] = useState('standard');

  // Mock cart data
  const [cartItems] = useState([
    {
      id: 1,
      name: 'iPhone 15 Pro Max',
      image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
      price: 1199.99,
      quantity: 1,
      variant: '256GB, Natural Titanium'
    },
    {
      id: 2,
      name: 'AirPods Pro (2nd gen)',
      image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400',
      price: 249.99,
      quantity: 2,
      variant: 'White'
    }
  ]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingCost = shippingMethod === 'express' ? 19.99 : subtotal >= 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  const steps = [
    { id: 1, name: 'Shipping', icon: TruckIcon },
    { id: 2, name: 'Payment', icon: CreditCardIcon },
    { id: 3, name: 'Review', icon: CheckCircleIcon }
  ];

  const shippingOptions = [
    {
      id: 'standard',
      name: 'Standard Shipping',
      price: subtotal >= 50 ? 0 : 9.99,
      duration: '5-7 business days',
      description: 'Free on orders over $50'
    },
    {
      id: 'express',
      name: 'Express Shipping',
      price: 19.99,
      duration: '1-2 business days',
      description: 'Fast delivery'
    }
  ];

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    const required = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'zipCode'];
    const missing = required.filter(field => !shippingInfo[field]);
    
    if (missing.length > 0) {
      toast.error('Please fill in all required fields');
      return;
    }

    setCurrentStep(2);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    
    // Validate payment info
    if (!paymentInfo.cardNumber || !paymentInfo.expiryDate || !paymentInfo.cvv || !paymentInfo.cardName) {
      toast.error('Please fill in all payment details');
      return;
    }

    setCurrentStep(3);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    
    try {
      // Simulate order processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Order placed successfully!');
      navigate('/order-confirmation', { 
        state: { 
          orderNumber: 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
          total: total 
        }
      });
    } catch (error) {
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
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

  const formatExpiryDate = (value) => {
    const v = value.replace(/\D/g, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <div className={`min-h-screen bg-gray-50 ${isMobile ? 'pb-20' : ''}`}>
      {/* Mobile Header */}
      {isMobile && (
        <div className="sticky top-0 bg-white border-b border-gray-200 z-20">
          <div className="flex items-center justify-between px-4 py-3">
            <button 
              onClick={() => currentStep > 1 ? setCurrentStep(currentStep - 1) : navigate('/cart')}
              className="p-2 -ml-2 text-gray-600"
            >
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900">Checkout</h1>
            <div className="w-10"></div>
          </div>
          
          {/* Progress Bar */}
          <div className="px-4 pb-3">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <React.Fragment key={step.id}>
                  <div className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      currentStep >= step.id
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {currentStep > step.id ? (
                        <CheckCircleIcon className="h-5 w-5" />
                      ) : (
                        <step.icon className="h-4 w-4" />
                      )}
                    </div>
                    <span className={`ml-2 text-xs font-medium ${
                      currentStep >= step.id ? 'text-blue-600' : 'text-gray-500'
                    }`}>
                      {step.name}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-px mx-3 ${
                      currentStep > step.id ? 'bg-blue-600' : 'bg-gray-200'
                    }`} />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className={`${isMobile ? 'p-4' : 'max-w-7xl mx-auto p-6'}`}>
        <div className={`${isMobile ? '' : 'flex gap-8'}`}>
          {/* Main Content */}
          <div className={`${isMobile ? 'mb-6' : 'flex-1'}`}>
            {/* Desktop Progress */}
            {!isMobile && (
              <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <div className="flex items-center justify-between">
                  {steps.map((step, index) => (
                    <React.Fragment key={step.id}>
                      <div className="flex items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          currentStep >= step.id
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-600'
                        }`}>
                          {currentStep > step.id ? (
                            <CheckCircleIcon className="h-6 w-6" />
                          ) : (
                            <step.icon className="h-5 w-5" />
                          )}
                        </div>
                        <span className={`ml-3 font-medium ${
                          currentStep >= step.id ? 'text-blue-600' : 'text-gray-500'
                        }`}>
                          {step.name}
                        </span>
                      </div>
                      {index < steps.length - 1 && (
                        <div className={`flex-1 h-px mx-8 ${
                          currentStep > step.id ? 'bg-blue-600' : 'bg-gray-200'
                        }`} />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            {/* Step Content */}
            <div className="bg-white rounded-lg shadow-sm">
              {/* Step 1: Shipping Information */}
              {currentStep === 1 && (
                <form onSubmit={handleShippingSubmit} className={`${isMobile ? 'p-4' : 'p-6'}`}>
                  <h2 className="text-lg font-semibold text-gray-900 mb-6">Shipping Information</h2>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          First Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={shippingInfo.firstName}
                          onChange={(e) => setShippingInfo({...shippingInfo, firstName: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={shippingInfo.lastName}
                          onChange={(e) => setShippingInfo({...shippingInfo, lastName: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={shippingInfo.email}
                        onChange={(e) => setShippingInfo({...shippingInfo, email: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={shippingInfo.phone}
                        onChange={(e) => setShippingInfo({...shippingInfo, phone: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Address *
                      </label>
                      <input
                        type="text"
                        required
                        value={shippingInfo.address}
                        onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Apartment, suite, etc. (optional)
                      </label>
                      <input
                        type="text"
                        value={shippingInfo.address2}
                        onChange={(e) => setShippingInfo({...shippingInfo, address2: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          City *
                        </label>
                        <input
                          type="text"
                          required
                          value={shippingInfo.city}
                          onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          State *
                        </label>
                        <select
                          required
                          value={shippingInfo.state}
                          onChange={(e) => setShippingInfo({...shippingInfo, state: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select</option>
                          <option value="CA">California</option>
                          <option value="NY">New York</option>
                          <option value="TX">Texas</option>
                          <option value="FL">Florida</option>
                          {/* Add more states */}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          ZIP Code *
                        </label>
                        <input
                          type="text"
                          required
                          value={shippingInfo.zipCode}
                          onChange={(e) => setShippingInfo({...shippingInfo, zipCode: e.target.value})}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Shipping Options */}
                  <div className="mt-8">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Shipping Method</h3>
                    <div className="space-y-3">
                      {shippingOptions.map((option) => (
                        <label
                          key={option.id}
                          className="flex items-center justify-between p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-gray-300"
                        >
                          <div className="flex items-center space-x-3">
                            <input
                              type="radio"
                              name="shipping"
                              value={option.id}
                              checked={shippingMethod === option.id}
                              onChange={(e) => setShippingMethod(e.target.value)}
                              className="text-blue-600 focus:ring-blue-500"
                            />
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-medium text-gray-900">{option.name}</span>
                                <span className="font-semibold text-gray-900">
                                  {option.price === 0 ? 'FREE' : formatPrice(option.price)}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600">{option.duration}</p>
                              <p className="text-sm text-gray-500">{option.description}</p>
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8">
                    <TouchButton type="submit" className="w-full">
                      Continue to Payment
                      <ChevronRightIcon className="h-5 w-5 ml-2" />
                    </TouchButton>
                  </div>
                </form>
              )}

              {/* Step 2: Payment Information */}
              {currentStep === 2 && (
                <form onSubmit={handlePaymentSubmit} className={`${isMobile ? 'p-4' : 'p-6'}`}>
                  <h2 className="text-lg font-semibold text-gray-900 mb-6">Payment Information</h2>
                  
                  <div className="space-y-6">
                    {/* Payment Method */}
                    <div>
                      <h3 className="text-sm font-medium text-gray-900 mb-3">Payment Method</h3>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center space-x-3 mb-4">
                          <CreditCardIcon className="h-5 w-5 text-gray-600" />
                          <span className="font-medium text-gray-900">Credit/Debit Card</span>
                        </div>
                        
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Card Number *
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="1234 5678 9012 3456"
                              value={paymentInfo.cardNumber}
                              onChange={(e) => setPaymentInfo({
                                ...paymentInfo, 
                                cardNumber: formatCardNumber(e.target.value)
                              })}
                              maxLength="19"
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Expiry Date *
                              </label>
                              <input
                                type="text"
                                required
                                placeholder="MM/YY"
                                value={paymentInfo.expiryDate}
                                onChange={(e) => setPaymentInfo({
                                  ...paymentInfo,
                                  expiryDate: formatExpiryDate(e.target.value)
                                })}
                                maxLength="5"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                CVV *
                              </label>
                              <input
                                type="text"
                                required
                                placeholder="123"
                                value={paymentInfo.cvv}
                                onChange={(e) => setPaymentInfo({
                                  ...paymentInfo,
                                  cvv: e.target.value.replace(/\D/g, '').substring(0, 4)
                                })}
                                maxLength="4"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Cardholder Name *
                            </label>
                            <input
                              type="text"
                              required
                              value={paymentInfo.cardName}
                              onChange={(e) => setPaymentInfo({...paymentInfo, cardName: e.target.value})}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>

                          <label className="flex items-center space-x-3">
                            <input
                              type="checkbox"
                              checked={paymentInfo.saveCard}
                              onChange={(e) => setPaymentInfo({...paymentInfo, saveCard: e.target.checked})}
                              className="text-blue-600 focus:ring-blue-500 rounded"
                            />
                            <span className="text-sm text-gray-700">Save card for future purchases</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Billing Address */}
                    <div>
                      <h3 className="text-sm font-medium text-gray-900 mb-3">Billing Address</h3>
                      <label className="flex items-center space-x-3 mb-4">
                        <input
                          type="checkbox"
                          checked={billingInfo.sameAsShipping}
                          onChange={(e) => setBillingInfo({...billingInfo, sameAsShipping: e.target.checked})}
                          className="text-blue-600 focus:ring-blue-500 rounded"
                        />
                        <span className="text-sm text-gray-700">Same as shipping address</span>
                      </label>

                      {!billingInfo.sameAsShipping && (
                        <div className="space-y-4 p-4 border border-gray-200 rounded-lg">
                          {/* Billing form fields would go here */}
                          <p className="text-sm text-gray-600">Billing address form would be implemented here</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 space-y-3">
                    <TouchButton type="submit" className="w-full">
                      Review Order
                      <ChevronRightIcon className="h-5 w-5 ml-2" />
                    </TouchButton>
                    <TouchButton
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(1)}
                      className="w-full"
                    >
                      Back to Shipping
                    </TouchButton>
                  </div>
                </form>
              )}

              {/* Step 3: Order Review */}
              {currentStep === 3 && (
                <div className={`${isMobile ? 'p-4' : 'p-6'}`}>
                  <h2 className="text-lg font-semibold text-gray-900 mb-6">Review Your Order</h2>
                  
                  <div className="space-y-6">
                    {/* Shipping Info Review */}
                    <div className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium text-gray-900">Shipping Address</h3>
                        <button
                          onClick={() => setCurrentStep(1)}
                          className="text-sm text-blue-600 hover:text-blue-700"
                        >
                          Edit
                        </button>
                      </div>
                      <div className="text-sm text-gray-700">
                        <p>{shippingInfo.firstName} {shippingInfo.lastName}</p>
                        <p>{shippingInfo.address}</p>
                        {shippingInfo.address2 && <p>{shippingInfo.address2}</p>}
                        <p>{shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}</p>
                        <p>{shippingInfo.email}</p>
                        <p>{shippingInfo.phone}</p>
                      </div>
                    </div>

                    {/* Payment Info Review */}
                    <div className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium text-gray-900">Payment Method</h3>
                        <button
                          onClick={() => setCurrentStep(2)}
                          className="text-sm text-blue-600 hover:text-blue-700"
                        >
                          Edit
                        </button>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CreditCardIcon className="h-5 w-5 text-gray-600" />
                        <span className="text-sm text-gray-700">
                          **** **** **** {paymentInfo.cardNumber.slice(-4)}
                        </span>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="border border-gray-200 rounded-lg p-4">
                      <h3 className="font-medium text-gray-900 mb-3">Order Items</h3>
                      <div className="space-y-3">
                        {cartItems.map((item) => (
                          <div key={item.id} className="flex space-x-3">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <h4 className="text-sm font-medium text-gray-900">{item.name}</h4>
                              <p className="text-sm text-gray-600">{item.variant}</p>
                              <div className="flex items-center justify-between mt-1">
                                <span className="text-sm text-gray-600">Qty: {item.quantity}</span>
                                <span className="text-sm font-medium text-gray-900">
                                  {formatPrice(item.price * item.quantity)}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 space-y-3">
                    <TouchButton
                      onClick={handlePlaceOrder}
                      disabled={loading}
                      className="w-full"
                    >
                      {loading ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Processing...
                        </>
                      ) : (
                        <>
                          <LockClosedIcon className="h-5 w-5 mr-2" />
                          Place Order • {formatPrice(total)}
                        </>
                      )}
                    </TouchButton>
                    <TouchButton
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(2)}
                      disabled={loading}
                      className="w-full"
                    >
                      Back to Payment
                    </TouchButton>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className={`${isMobile ? '' : 'w-96'}`}>
            {isMobile ? (
              /* Mobile Order Summary - Collapsible */
              <div className="bg-white rounded-lg shadow-sm">
                <button
                  onClick={() => setOrderSummaryExpanded(!orderSummaryExpanded)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <span className="font-medium text-gray-900">Order Summary</span>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-gray-900">{formatPrice(total)}</span>
                    <ChevronDownIcon 
                      className={`h-5 w-5 transform transition-transform ${
                        orderSummaryExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>
                
                {orderSummaryExpanded && (
                  <div className="px-4 pb-4 border-t border-gray-200">
                    {/* Order summary content */}
                    <div className="space-y-3 pt-4">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex justify-between text-sm">
                          <span className="text-gray-600">{item.name} × {item.quantity}</span>
                          <span className="text-gray-900">{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      ))}
                      
                      <div className="border-t border-gray-200 pt-3 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Subtotal</span>
                          <span className="text-gray-900">{formatPrice(subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Shipping</span>
                          <span className="text-gray-900">
                            {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Tax</span>
                          <span className="text-gray-900">{formatPrice(tax)}</span>
                        </div>
                        <div className="flex justify-between font-semibold border-t border-gray-200 pt-2">
                          <span className="text-gray-900">Total</span>
                          <span className="text-gray-900">{formatPrice(total)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Desktop Order Summary - Always Visible */
              <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
                
                <div className="space-y-4 mb-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex space-x-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">{item.name}</h4>
                        <p className="text-xs text-gray-600">{item.variant}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs text-gray-600">Qty: {item.quantity}</span>
                          <span className="text-sm font-medium text-gray-900">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-gray-900">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping</span>
                    <span className="text-gray-900">
                      {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax</span>
                    <span className="text-gray-900">{formatPrice(tax)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg border-t border-gray-200 pt-3">
                    <span className="text-gray-900">Total</span>
                    <span className="text-gray-900">{formatPrice(total)}</span>
                  </div>
                </div>

                {/* Security Badge */}
                <div className="mt-6 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <LockClosedIcon className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <div className="text-xs text-green-800">
                      <p className="font-medium mb-1">Secure Checkout</p>
                      <p>Your payment information is protected with 256-bit SSL encryption.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileCheckout;