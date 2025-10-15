import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  Button, 
  Card, 
  Badge, 
  Input, 
  Spinner,
  Progress 
} from '../components/ui';
import { 
  ShoppingBag, 
  CreditCard, 
  Truck, 
  Shield, 
  CheckCircle,
  Lock,
  ArrowRight,
  ArrowLeft,
  Plus,
  Edit2,
  MapPin,
  Phone,
  Mail,
  User
} from 'lucide-react';

const CheckoutPage = () => {
  const navigate = useNavigate();
  
  // Checkout state management
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [isGuest, setIsGuest] = useState(false);
  
  // Form states
  const [contactInfo, setContactInfo] = useState({
    email: '',
    firstName: '',
    lastName: '',
    phone: ''
  });
  
  const [shippingAddress, setShippingAddress] = useState({
    address: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States'
  });
  
  const [billingAddress, setBillingAddress] = useState({
    sameAsShipping: true,
    address: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States'
  });
  
  const [paymentInfo, setPaymentInfo] = useState({
    method: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardName: '',
    saveCard: false
  });
  
  const [orderSummary, setOrderSummary] = useState({
    subtotal: 0,
    shipping: 0,
    tax: 0,
    discount: 0,
    total: 0
  });

  // Checkout steps
  const steps = [
    { id: 0, title: 'Contact', icon: Mail },
    { id: 1, title: 'Shipping', icon: Truck },
    { id: 2, title: 'Payment', icon: CreditCard },
    { id: 3, title: 'Review', icon: CheckCircle }
  ];

  useEffect(() => {
    fetchCartItems();
  }, []);

  const fetchCartItems = async () => {
    setLoading(true);
    try {
      // In real app, fetch from API
      const response = await fetch('/api/cart', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      setCartItems(data.items || []);
      calculateOrderSummary(data.items || []);
    } catch (error) {
      console.error('Error fetching cart:', error);
      // Mock cart data for development
      const mockItems = [
        {
          _id: '1',
          product: {
            _id: '1',
            name: 'iPhone 15 Pro Max 256GB',
            price: 1199,
            image: '/images/iphone-15-pro.jpg',
            brand: 'Apple'
          },
          quantity: 1,
          price: 1199,
          variant: 'Natural Titanium'
        },
        {
          _id: '2',
          product: {
            _id: '2',
            name: 'AirPods Pro 2nd Gen',
            price: 249,
            image: '/images/airpods-pro.jpg',
            brand: 'Apple'
          },
          quantity: 2,
          price: 249
        }
      ];
      setCartItems(mockItems);
      calculateOrderSummary(mockItems);
    } finally {
      setLoading(false);
    }
  };

  const calculateOrderSummary = (items) => {
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 15.99;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;
    
    setOrderSummary({
      subtotal,
      shipping,
      tax,
      discount: 0,
      total
    });
  };

  const handleNextStep = () => {
    if (validateCurrentStep()) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 0: // Contact
        return contactInfo.email && contactInfo.firstName && contactInfo.lastName;
      case 1: // Shipping
        return shippingAddress.address && shippingAddress.city && shippingAddress.zipCode;
      case 2: // Payment
        return paymentInfo.cardNumber && paymentInfo.expiryDate && paymentInfo.cvv && paymentInfo.cardName;
      default:
        return true;
    }
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      // In real app, process payment and create order
      const orderData = {
        contactInfo,
        shippingAddress,
        billingAddress: billingAddress.sameAsShipping ? shippingAddress : billingAddress,
        paymentInfo: {
          method: paymentInfo.method,
          // Don't send full card details in real app
        },
        items: cartItems,
        summary: orderSummary
      };
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Navigate to success page
      navigate('/order-success', { 
        state: { 
          orderId: 'ORD-' + Date.now(),
          orderData 
        }
      });
    } catch (error) {
      console.error('Error placing order:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderContactStep = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Information</h2>
        
        {/* Guest/Account Toggle */}
        <div className="mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsGuest(false)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                !isGuest ? 'border-primary bg-primary-50 text-primary' : 'border-gray-300 text-gray-600'
              }`}
            >
              <User className="w-4 h-4" />
              Sign In
            </button>
            <button
              onClick={() => setIsGuest(true)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                isGuest ? 'border-primary bg-primary-50 text-primary' : 'border-gray-300 text-gray-600'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              Guest Checkout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="First Name"
            value={contactInfo.firstName}
            onChange={(e) => setContactInfo(prev => ({ ...prev, firstName: e.target.value }))}
            required
          />
          <Input
            label="Last Name"
            value={contactInfo.lastName}
            onChange={(e) => setContactInfo(prev => ({ ...prev, lastName: e.target.value }))}
            required
          />
          <Input
            label="Email Address"
            type="email"
            value={contactInfo.email}
            onChange={(e) => setContactInfo(prev => ({ ...prev, email: e.target.value }))}
            className="md:col-span-2"
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            value={contactInfo.phone}
            onChange={(e) => setContactInfo(prev => ({ ...prev, phone: e.target.value }))}
            className="md:col-span-2"
          />
        </div>
      </div>
    </div>
  );

  const renderShippingStep = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Shipping Address</h2>
      
      <div className="space-y-4">
        <Input
          label="Street Address"
          value={shippingAddress.address}
          onChange={(e) => setShippingAddress(prev => ({ ...prev, address: e.target.value }))}
          required
        />
        <Input
          label="Apartment, suite, etc. (optional)"
          value={shippingAddress.apartment}
          onChange={(e) => setShippingAddress(prev => ({ ...prev, apartment: e.target.value }))}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="City"
            value={shippingAddress.city}
            onChange={(e) => setShippingAddress(prev => ({ ...prev, city: e.target.value }))}
            required
          />
          <Input
            label="State"
            value={shippingAddress.state}
            onChange={(e) => setShippingAddress(prev => ({ ...prev, state: e.target.value }))}
            required
          />
          <Input
            label="ZIP Code"
            value={shippingAddress.zipCode}
            onChange={(e) => setShippingAddress(prev => ({ ...prev, zipCode: e.target.value }))}
            required
          />
        </div>
        
        {/* Shipping Options */}
        <div className="mt-6">
          <h3 className="font-medium text-gray-900 mb-3">Shipping Method</h3>
          <div className="space-y-3">
            <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
              <div className="flex items-center gap-3">
                <input type="radio" name="shipping" defaultChecked className="text-primary" />
                <div>
                  <p className="font-medium">Standard Shipping</p>
                  <p className="text-sm text-gray-600">5-7 business days</p>
                </div>
              </div>
              <span className="font-medium">Free</span>
            </label>
            <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
              <div className="flex items-center gap-3">
                <input type="radio" name="shipping" className="text-primary" />
                <div>
                  <p className="font-medium">Express Shipping</p>
                  <p className="text-sm text-gray-600">2-3 business days</p>
                </div>
              </div>
              <span className="font-medium">$15.99</span>
            </label>
            <label className="flex items-center justify-between p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
              <div className="flex items-center gap-3">
                <input type="radio" name="shipping" className="text-primary" />
                <div>
                  <p className="font-medium">Overnight Delivery</p>
                  <p className="text-sm text-gray-600">Next business day</p>
                </div>
              </div>
              <span className="font-medium">$29.99</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPaymentStep = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Information</h2>
      
      {/* Payment Methods */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
            <input 
              type="radio" 
              name="payment" 
              value="card"
              checked={paymentInfo.method === 'card'}
              onChange={(e) => setPaymentInfo(prev => ({ ...prev, method: e.target.value }))}
              className="text-primary mr-3"
            />
            <CreditCard className="w-5 h-5 mr-2" />
            Credit Card
          </label>
          <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
            <input 
              type="radio" 
              name="payment" 
              value="paypal"
              onChange={(e) => setPaymentInfo(prev => ({ ...prev, method: e.target.value }))}
              className="text-primary mr-3"
            />
            <div className="w-5 h-5 mr-2 bg-blue-600 rounded text-white text-xs flex items-center justify-center">P</div>
            PayPal
          </label>
          <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
            <input 
              type="radio" 
              name="payment" 
              value="apple"
              onChange={(e) => setPaymentInfo(prev => ({ ...prev, method: e.target.value }))}
              className="text-primary mr-3"
            />
            <div className="w-5 h-5 mr-2 bg-gray-900 rounded text-white text-xs flex items-center justify-center">A</div>
            Apple Pay
          </label>
        </div>

        {/* Card Details */}
        {paymentInfo.method === 'card' && (
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
            <Input
              label="Cardholder Name"
              value={paymentInfo.cardName}
              onChange={(e) => setPaymentInfo(prev => ({ ...prev, cardName: e.target.value }))}
              required
            />
            <Input
              label="Card Number"
              value={paymentInfo.cardNumber}
              onChange={(e) => setPaymentInfo(prev => ({ ...prev, cardNumber: e.target.value }))}
              placeholder="1234 5678 9012 3456"
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Expiry Date"
                value={paymentInfo.expiryDate}
                onChange={(e) => setPaymentInfo(prev => ({ ...prev, expiryDate: e.target.value }))}
                placeholder="MM/YY"
                required
              />
              <Input
                label="CVV"
                value={paymentInfo.cvv}
                onChange={(e) => setPaymentInfo(prev => ({ ...prev, cvv: e.target.value }))}
                placeholder="123"
                required
              />
            </div>
            <label className="flex items-center gap-2">
              <input 
                type="checkbox"
                checked={paymentInfo.saveCard}
                onChange={(e) => setPaymentInfo(prev => ({ ...prev, saveCard: e.target.checked }))}
                className="text-primary"
              />
              <span className="text-sm">Save card for future purchases</span>
            </label>
          </div>
        )}
      </div>

      {/* Billing Address */}
      <div>
        <label className="flex items-center gap-2 mb-4">
          <input 
            type="checkbox"
            checked={billingAddress.sameAsShipping}
            onChange={(e) => setBillingAddress(prev => ({ ...prev, sameAsShipping: e.target.checked }))}
            className="text-primary"
          />
          <span>Billing address same as shipping</span>
        </label>
        
        {!billingAddress.sameAsShipping && (
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium">Billing Address</h3>
            <Input
              label="Street Address"
              value={billingAddress.address}
              onChange={(e) => setBillingAddress(prev => ({ ...prev, address: e.target.value }))}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="City"
                value={billingAddress.city}
                onChange={(e) => setBillingAddress(prev => ({ ...prev, city: e.target.value }))}
              />
              <Input
                label="State"
                value={billingAddress.state}
                onChange={(e) => setBillingAddress(prev => ({ ...prev, state: e.target.value }))}
              />
              <Input
                label="ZIP Code"
                value={billingAddress.zipCode}
                onChange={(e) => setBillingAddress(prev => ({ ...prev, zipCode: e.target.value }))}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderReviewStep = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Review Your Order</h2>
      
      {/* Contact Info Review */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-medium flex items-center gap-2">
            <Mail className="w-4 h-4" />
            Contact Information
          </h3>
          <Button variant="ghost" size="sm" onClick={() => setCurrentStep(0)}>
            <Edit2 className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-sm text-gray-600">
          {contactInfo.firstName} {contactInfo.lastName} • {contactInfo.email}
        </p>
      </Card>

      {/* Shipping Info Review */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-medium flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Shipping Address
          </h3>
          <Button variant="ghost" size="sm" onClick={() => setCurrentStep(1)}>
            <Edit2 className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-sm text-gray-600">
          {shippingAddress.address}, {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}
        </p>
      </Card>

      {/* Payment Info Review */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-medium flex items-center gap-2">
            <CreditCard className="w-4 h-4" />
            Payment Method
          </h3>
          <Button variant="ghost" size="sm" onClick={() => setCurrentStep(2)}>
            <Edit2 className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-sm text-gray-600">
          {paymentInfo.method === 'card' ? `••••••••••••${paymentInfo.cardNumber.slice(-4)}` : paymentInfo.method}
        </p>
      </Card>

      {/* Security Assurance */}
      <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
        <Shield className="w-6 h-6 text-green-600" />
        <div>
          <p className="font-medium text-green-900">Secure Checkout</p>
          <p className="text-sm text-green-700">Your payment information is encrypted and secure</p>
        </div>
      </div>
    </div>
  );

  if (loading && cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <Helmet>
        <title>Checkout - Elecxo</title>
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    index <= currentStep 
                      ? 'bg-primary border-primary text-white' 
                      : 'bg-white border-gray-300 text-gray-400'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className={`ml-2 text-sm font-medium ${
                    index <= currentStep ? 'text-primary' : 'text-gray-400'
                  }`}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 mx-4 ${
                      index < currentStep ? 'bg-primary' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
          <Progress 
            value={(currentStep + 1) / steps.length * 100} 
            className="h-2"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              {currentStep === 0 && renderContactStep()}
              {currentStep === 1 && renderShippingStep()}
              {currentStep === 2 && renderPaymentStep()}
              {currentStep === 3 && renderReviewStep()}
              
              {/* Navigation Buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={handlePrevStep}
                  disabled={currentStep === 0}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </Button>
                
                {currentStep < steps.length - 1 ? (
                  <Button
                    onClick={handleNextStep}
                    disabled={!validateCurrentStep()}
                    className="flex items-center gap-2"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
                  >
                    {loading ? (
                      <Spinner size="sm" />
                    ) : (
                      <Lock className="w-4 h-4" />
                    )}
                    {loading ? 'Processing...' : 'Place Order'}
                  </Button>
                )}
              </div>
            </Card>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
              
              {/* Cart Items */}
              <div className="space-y-4 mb-6">
                {cartItems.map(item => (
                  <div key={item._id} className="flex items-center gap-3">
                    <div className="relative w-16 h-16 bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                      <Badge 
                        variant="primary"
                        className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs"
                      >
                        {item.quantity}
                      </Badge>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-gray-900 truncate">
                        {item.product.name}
                      </p>
                      {item.variant && (
                        <p className="text-xs text-gray-600">{item.variant}</p>
                      )}
                      <p className="text-sm font-medium text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Totals */}
              <div className="space-y-3 border-t pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span>${orderSummary.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span>{orderSummary.shipping === 0 ? 'Free' : `$${orderSummary.shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax</span>
                  <span>${orderSummary.tax.toFixed(2)}</span>
                </div>
                {orderSummary.discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount</span>
                    <span>-${orderSummary.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-semibold border-t pt-3">
                  <span>Total</span>
                  <span>${orderSummary.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Security Badges */}
              <div className="mt-6 pt-4 border-t">
                <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Shield className="w-4 h-4" />
                    SSL Secure
                  </div>
                  <div className="flex items-center gap-1">
                    <Lock className="w-4 h-4" />
                    256-bit Encryption
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;