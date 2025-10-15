import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CheckIcon,
  CreditCardIcon,
  TruckIcon,
  UserIcon,
  ShieldCheckIcon,
  ArrowLeftIcon,
  LockClosedIcon,
  MapPinIcon,
  ClipboardDocumentCheckIcon
} from '@heroicons/react/24/outline';
import { CheckCircleIcon } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';
import PaymentStep from '../components/checkout/PaymentStep';
import OrderReviewStep from '../components/checkout/OrderReviewStep';

const Checkout = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form data for all steps
  const [formData, setFormData] = useState({
    // Step 1: Shipping Information
    shipping: {
      fullName: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      apartment: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'United States'
    },
    // Step 2: Delivery Method
    delivery: {
      method: 'standard'
    },
    // Step 3: Payment Information
    payment: {
      method: 'card', // 'card', 'paypal', 'apple_pay'
      cardNumber: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
      nameOnCard: '',
      billingAddressSame: true,
      billingAddress: {
        address: '',
        apartment: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'United States'
      }
    }
  });

  const [appliedPromo, setAppliedPromo] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [calculations, setCalculations] = useState({
    subtotal: 0,
    discount: 0,
    shipping: 0,
    tax: 0,
    total: 0
  });

  // Mock cart data - in a real app, this would come from context
  useEffect(() => {
    const mockCartItems = [
      {
        id: 1,
        productId: 1,
        name: 'iPhone 15 Pro Max',
        price: 1199,
        salePrice: 1099,
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300',
        quantity: 1,
        variant: 'Natural Titanium, 256GB'
      },
      {
        id: 2,
        productId: 4,
        name: 'Sony WH-1000XM5',
        price: 399,
        salePrice: 299,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300',
        quantity: 2,
        variant: 'Black'
      }
    ];

    // Mock applied promo
    const mockPromo = {
      code: 'SAVE10',
      discount: 0.10,
      type: 'percentage',
      description: '10% off'
    };

    setTimeout(() => {
      setCartItems(mockCartItems);
      setAppliedPromo(mockPromo);
      setLoading(false);
    }, 500);
  }, []);

  const steps = [
    { id: 1, title: 'Shipping', icon: MapPinIcon, description: 'Delivery address' },
    { id: 2, title: 'Delivery', icon: TruckIcon, description: 'Shipping method' },
    { id: 3, title: 'Payment', icon: CreditCardIcon, description: 'Payment details' },
    { id: 4, title: 'Review', icon: ClipboardDocumentCheckIcon, description: 'Order confirmation' }
  ];

  const deliveryMethods = [
    {
      id: 'standard',
      name: 'Standard Shipping',
      description: '5-7 business days',
      time: '5-7 days',
      price: 9.99,
      estimatedDays: '5-7'
    },
    {
      id: 'express', 
      name: 'Express Shipping',
      description: '2-3 business days',
      time: '2-3 days',
      price: 19.99,
      estimatedDays: '2-3'
    },
    {
      id: 'overnight',
      name: 'Overnight Shipping',
      description: 'Next business day',
      time: '1 day',
      price: 39.99,
      estimatedDays: '1'
    }
  ];

  // Calculations
  const getSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item.salePrice || item.price;
      return total + (price * item.quantity);
    }, 0);
  };

  const getDiscount = () => {
    if (!appliedPromo) return 0;
    const subtotal = getSubtotal();
    if (appliedPromo.type === 'percentage') {
      return subtotal * appliedPromo.discount;
    }
    return appliedPromo.discount;
  };

  const getShippingCost = () => {
    const subtotal = getSubtotal();
    if (subtotal >= 75) return 0; // Free shipping threshold
    
    const selectedMethod = deliveryMethods.find(method => method.id === formData.delivery.method);
    return selectedMethod ? selectedMethod.price : 0;
  };

  const getTax = () => {
    const subtotal = getSubtotal();
    const discount = getDiscount();
    const taxableAmount = subtotal - discount;
    return taxableAmount * 0.08; // 8% tax
  };

  const getTotal = () => {
    const subtotal = getSubtotal();
    const discount = getDiscount();
    const shipping = getShippingCost();
    const tax = getTax();
    return Math.max(0, subtotal - discount + shipping + tax);
  };

  const updateFormData = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const updateNestedFormData = (section, field, value) => {
    if (typeof field === 'object') {
      // Handle nested object updates
      setFormData(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          ...field
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: value
        }
      }));
    }
  };

  // Update calculations when cart items or form data changes
  useEffect(() => {
    const subtotal = getSubtotal();
    const discount = getDiscount();
    const shipping = getShippingCost();
    const tax = getTax();
    const total = getTotal();

    setCalculations({
      subtotal,
      discount,
      shipping,
      tax,
      total,
      promoCode: appliedPromo?.code
    });
  }, [cartItems, formData, appliedPromo]);

  const validateStep = (step) => {
    switch (step) {
      case 1:
        const { shipping } = formData;
        const requiredFields = ['firstName', 'lastName', 'fullName', 'email', 'phone', 'address', 'city', 'state', 'zipCode'];
        const missingFields = requiredFields.filter(field => !shipping[field]?.trim());
        
        if (missingFields.length > 0) {
          toast.error('Please fill in all required fields');
          return false;
        }
        
        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(shipping.email)) {
          toast.error('Please enter a valid email address');
          return false;
        }
        
        return true;

      case 2:
        if (!formData.delivery.method) {
          toast.error('Please select a delivery method');
          return false;
        }
        return true;

      case 3:
        const { payment } = formData;
        if (payment.method === 'card') {
          const cardRequiredFields = ['cardNumber', 'expiryMonth', 'expiryYear', 'cvv', 'nameOnCard'];
          const missingCardFields = cardRequiredFields.filter(field => !payment[field]?.toString().trim());
          
          if (missingCardFields.length > 0) {
            toast.error('Please fill in all payment details');
            return false;
          }
          
          // Basic card number validation (should be 16 digits)
          const cardNumber = payment.cardNumber.replace(/\s/g, '');
          if (cardNumber.length < 13 || cardNumber.length > 19) {
            toast.error('Please enter a valid card number');
            return false;
          }
        }
        return true;

      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < steps.length) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePlaceOrder = async () => {
    if (currentStep === 3 && !validateStep(3)) return;

    setProcessing(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Generate order data
      const orderNumber = Math.random().toString(36).substr(2, 9).toUpperCase();
      const transactionId = 'txn_' + Math.random().toString(36).substr(2, 16);
      
      const orderData = {
        orderNumber,
        transactionId,
        items: cartItems,
        shipping: formData.shipping,
        delivery: {
          method: formData.delivery.method,
          methodName: deliveryMethods.find(m => m.id === formData.delivery.method)?.name
        },
        payment: {
          method: formData.payment.method,
          methodDisplay: formData.payment.method === 'card' 
            ? `Card ending in ${formData.payment.cardNumber.slice(-4)}` 
            : formData.payment.method === 'paypal' 
            ? 'PayPal' 
            : 'Apple Pay'
        },
        calculations
      };

      // Store order data for confirmation page
      localStorage.setItem('lastOrder', JSON.stringify(orderData));
      
      toast.success('Order placed successfully!');
      navigate('/order-confirmation', { state: { orderData } });
    } catch (error) {
      toast.error('Failed to process payment. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  const handleEditStep = (stepName) => {
    const stepMap = {
      cart: 0, // Navigate to cart
      shipping: 1,
      delivery: 2,
      payment: 3
    };
    
    if (stepName === 'cart') {
      navigate('/cart');
    } else {
      setCurrentStep(stepMap[stepName]);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
            <p className="text-gray-600 mb-8">Add some items to your cart before checking out.</p>
            <button
              onClick={() => navigate('/products')}
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/cart')}
            className="flex items-center text-gray-600 hover:text-gray-800 transition-colors duration-200"
          >
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Back to Cart
          </button>
          
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          
          <div className="flex items-center space-x-1">
            <LockClosedIcon className="h-5 w-5 text-green-600" />
            <span className="text-sm text-green-600 font-medium">Secure Checkout</span>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            {steps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div className="flex flex-col items-center">
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                      currentStep > step.id
                        ? 'bg-green-600 border-green-600 text-white'
                        : currentStep === step.id
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white border-gray-300 text-gray-400'
                    }`}
                  >
                    {currentStep > step.id ? (
                      <CheckCircleIcon className="h-6 w-6" />
                    ) : (
                      <step.icon className="h-5 w-5" />
                    )}
                  </div>
                  <div className="mt-2 text-center">
                    <div
                      className={`text-sm font-medium ${
                        currentStep >= step.id ? 'text-gray-900' : 'text-gray-400'
                      }`}
                    >
                      {step.title}
                    </div>
                    <div className="text-xs text-gray-500">{step.description}</div>
                  </div>
                </div>
                
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-4 ${
                      currentStep > step.id ? 'bg-green-600' : 'bg-gray-300'
                    }`}
                    style={{ minWidth: '60px' }}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              {/* Step 1: Shipping Information */}
              {currentStep === 1 && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Shipping Information
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.shipping.firstName}
                        onChange={(e) => {
                          updateFormData('shipping', 'firstName', e.target.value);
                          updateFormData('shipping', 'fullName', `${e.target.value} ${formData.shipping.lastName}`.trim());
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.shipping.lastName}
                        onChange={(e) => {
                          updateFormData('shipping', 'lastName', e.target.value);
                          updateFormData('shipping', 'fullName', `${formData.shipping.firstName} ${e.target.value}`.trim());
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.shipping.email}
                        onChange={(e) => updateFormData('shipping', 'email', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.shipping.phone}
                        onChange={(e) => updateFormData('shipping', 'phone', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Street Address *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.shipping.address}
                        onChange={(e) => updateFormData('shipping', 'address', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Apartment, suite, etc. (optional)
                      </label>
                      <input
                        type="text"
                        value={formData.shipping.apartment}
                        onChange={(e) => updateFormData('shipping', 'apartment', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.shipping.city}
                        onChange={(e) => updateFormData('shipping', 'city', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        State *
                      </label>
                      <select
                        required
                        value={formData.shipping.state}
                        onChange={(e) => updateFormData('shipping', 'state', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select State</option>
                        <option value="AL">Alabama</option>
                        <option value="AK">Alaska</option>
                        <option value="AZ">Arizona</option>
                        <option value="AR">Arkansas</option>
                        <option value="CA">California</option>
                        <option value="CO">Colorado</option>
                        <option value="CT">Connecticut</option>
                        <option value="DE">Delaware</option>
                        <option value="FL">Florida</option>
                        <option value="GA">Georgia</option>
                        <option value="HI">Hawaii</option>
                        <option value="ID">Idaho</option>
                        <option value="IL">Illinois</option>
                        <option value="IN">Indiana</option>
                        <option value="IA">Iowa</option>
                        <option value="KS">Kansas</option>
                        <option value="KY">Kentucky</option>
                        <option value="LA">Louisiana</option>
                        <option value="ME">Maine</option>
                        <option value="MD">Maryland</option>
                        <option value="MA">Massachusetts</option>
                        <option value="MI">Michigan</option>
                        <option value="MN">Minnesota</option>
                        <option value="MS">Mississippi</option>
                        <option value="MO">Missouri</option>
                        <option value="MT">Montana</option>
                        <option value="NE">Nebraska</option>
                        <option value="NV">Nevada</option>
                        <option value="NH">New Hampshire</option>
                        <option value="NJ">New Jersey</option>
                        <option value="NM">New Mexico</option>
                        <option value="NY">New York</option>
                        <option value="NC">North Carolina</option>
                        <option value="ND">North Dakota</option>
                        <option value="OH">Ohio</option>
                        <option value="OK">Oklahoma</option>
                        <option value="OR">Oregon</option>
                        <option value="PA">Pennsylvania</option>
                        <option value="RI">Rhode Island</option>
                        <option value="SC">South Carolina</option>
                        <option value="SD">South Dakota</option>
                        <option value="TN">Tennessee</option>
                        <option value="TX">Texas</option>
                        <option value="UT">Utah</option>
                        <option value="VT">Vermont</option>
                        <option value="VA">Virginia</option>
                        <option value="WA">Washington</option>
                        <option value="WV">West Virginia</option>
                        <option value="WI">Wisconsin</option>
                        <option value="WY">Wyoming</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        ZIP Code *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.shipping.zipCode}
                        onChange={(e) => updateFormData('shipping', 'zipCode', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Country
                      </label>
                      <select
                        value={formData.shipping.country}
                        onChange={(e) => updateFormData('shipping', 'country', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="United States">United States</option>
                        <option value="Canada">Canada</option>
                        <option value="Mexico">Mexico</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Delivery Method */}
              {currentStep === 2 && (
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Delivery Method
                  </h2>
                  
                  <div className="space-y-4">
                    {deliveryMethods.map((method) => (
                      <div
                        key={method.id}
                        className={`border-2 rounded-lg p-4 cursor-pointer transition-colors duration-200 ${
                          formData.delivery.method === method.id
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => updateFormData('delivery', 'method', method.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <input
                              type="radio"
                              name="deliveryMethod"
                              value={method.id}
                              checked={formData.delivery.method === method.id}
                              onChange={() => updateFormData('delivery', 'method', method.id)}
                              className="text-blue-600"
                            />
                            <div>
                              <h3 className="font-medium text-gray-900">{method.name}</h3>
                              <p className="text-sm text-gray-600">{method.description}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-medium text-gray-900">
                              {getSubtotal() >= 75 && method.id === 'standard' ? 'FREE' : `$${method.price}`}
                            </div>
                            <div className="text-sm text-gray-600">
                              {method.estimatedDays} days
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {getSubtotal() >= 75 && (
                    <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
                      <div className="flex items-center space-x-2">
                        <ShieldCheckIcon className="h-5 w-5 text-green-600" />
                        <span className="text-sm text-green-800 font-medium">
                          You qualify for free standard shipping!
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Payment Information */}
              {currentStep === 3 && (
                <PaymentStep
                  formData={formData}
                  updateFormData={updateFormData}
                  updateNestedFormData={updateNestedFormData}
                  onNext={nextStep}
                  onPrev={prevStep}
                  processing={processing}
                  onPlaceOrder={handlePlaceOrder}
                />
              )}

              {/* Step 4: Order Review */}
              {currentStep === 4 && (
                <OrderReviewStep
                  formData={formData}
                  cartItems={cartItems}
                  calculations={calculations}
                  deliveryMethods={deliveryMethods}
                  onEdit={handleEditStep}
                  onPlaceOrder={handlePlaceOrder}
                  processing={processing}
                />
              )}

              {/* Navigation Buttons - Only show for steps 1 and 2 */}
              {(currentStep === 1 || currentStep === 2) && (
                <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
                  <button
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    className="flex items-center space-x-2 px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                  >
                    <ArrowLeftIcon className="h-4 w-4" />
                    <span>Previous</span>
                  </button>
                  
                  <button
                    onClick={nextStep}
                    className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
                  >
                    <span>Continue</span>
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Order Summary
              </h3>

              {/* Cart Items */}
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex space-x-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900 line-clamp-2">
                        {item.name}
                      </h4>
                      {item.variant && (
                        <p className="text-xs text-gray-600">{item.variant}</p>
                      )}
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-sm text-gray-600">Qty: {item.quantity}</span>
                        <span className="text-sm font-medium text-gray-900">
                          ${((item.salePrice || item.price) * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cost Breakdown */}
              <div className="space-y-3 border-t border-gray-200 pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">${getSubtotal().toFixed(2)}</span>
                </div>

                {appliedPromo && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">Discount ({appliedPromo.code})</span>
                    <span className="text-green-600">-${getDiscount().toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-gray-900">
                    {getShippingCost() === 0 ? 'FREE' : `$${getShippingCost().toFixed(2)}`}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax</span>
                  <span className="text-gray-900">${getTax().toFixed(2)}</span>
                </div>

                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between">
                    <span className="text-base font-semibold text-gray-900">Total</span>
                    <span className="text-base font-semibold text-gray-900">
                      ${getTotal().toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    
  );
};

export default Checkout;