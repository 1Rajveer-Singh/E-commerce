import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  TrashIcon,
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
  ChevronLeftIcon,
  CreditCardIcon,
  TruckIcon,
  TagIcon,
  GiftIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { useResponsive, TouchButton } from '../utils/responsive';
import toast from 'react-hot-toast';

const MobileCart = () => {
  const navigate = useNavigate();
  const { isMobile, isTablet } = useResponsive();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [promocode, setPromocode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [showPromoInput, setShowPromoInput] = useState(false);
  const [shippingOption, setShippingOption] = useState('standard');

  // Mock cart data
  useEffect(() => {
    const mockCartItems = [
      {
        id: 1,
        productId: 'iphone-15-pro',
        name: 'iPhone 15 Pro Max',
        brand: 'Apple',
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
        price: 1199.99,
        originalPrice: 1299.99,
        quantity: 1,
        variant: '256GB',
        color: 'Natural Titanium',
        inStock: true,
        maxQuantity: 10
      },
      {
        id: 2,
        productId: 'airpods-pro',
        name: 'AirPods Pro (2nd gen)',
        brand: 'Apple',
        image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400',
        price: 249.99,
        originalPrice: null,
        quantity: 2,
        variant: null,
        color: 'White',
        inStock: true,
        maxQuantity: 5
      },
      {
        id: 3,
        productId: 'macbook-air',
        name: 'MacBook Air M2',
        brand: 'Apple',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
        price: 1199.00,
        originalPrice: 1299.00,
        quantity: 1,
        variant: '13-inch, 8GB RAM, 256GB SSD',
        color: 'Midnight',
        inStock: false,
        maxQuantity: 3
      }
    ];

    setCartItems(mockCartItems);
    setLoading(false);
  }, []);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeItem(itemId);
      return;
    }

    setCartItems(items =>
      items.map(item => {
        if (item.id === itemId) {
          const quantity = Math.min(newQuantity, item.maxQuantity);
          return { ...item, quantity };
        }
        return item;
      })
    );

    toast.success('Cart updated');
  };

  const removeItem = (itemId) => {
    setCartItems(items => items.filter(item => item.id !== itemId));
    toast.success('Item removed from cart');
  };

  const clearCart = () => {
    setCartItems([]);
    toast.success('Cart cleared');
  };

  const applyPromoCode = () => {
    const validPromoCodes = {
      'SAVE10': { type: 'percentage', value: 10, description: '10% off' },
      'FREESHIP': { type: 'shipping', value: 0, description: 'Free shipping' },
      'SAVE50': { type: 'fixed', value: 50, description: '$50 off' }
    };

    const promo = validPromoCodes[promocode.toUpperCase()];
    
    if (promo) {
      setAppliedPromo({ code: promocode.toUpperCase(), ...promo });
      setShowPromoInput(false);
      setPromocode('');
      toast.success(`Promo code applied: ${promo.description}`);
    } else {
      toast.error('Invalid promo code');
    }
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    toast.success('Promo code removed');
  };

  // Calculations
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  let discount = 0;
  if (appliedPromo) {
    if (appliedPromo.type === 'percentage') {
      discount = subtotal * (appliedPromo.value / 100);
    } else if (appliedPromo.type === 'fixed') {
      discount = Math.min(appliedPromo.value, subtotal);
    }
  }

  const afterDiscount = subtotal - discount;
  
  const shippingCost = appliedPromo?.type === 'shipping' ? 0 :
    shippingOption === 'express' ? 19.99 :
    afterDiscount >= 50 ? 0 : 9.99;

  const tax = afterDiscount * 0.08; // 8% tax
  const total = afterDiscount + shippingCost + tax;

  const shippingOptions = [
    {
      id: 'standard',
      name: 'Standard Shipping',
      price: afterDiscount >= 50 ? 0 : 9.99,
      duration: '5-7 business days',
      description: 'Free on orders over $50'
    },
    {
      id: 'express',
      name: 'Express Shipping',
      price: appliedPromo?.type === 'shipping' ? 0 : 19.99,
      duration: '1-2 business days',
      description: 'Fast delivery'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className={`min-h-screen bg-gray-50 ${isMobile ? 'pb-20' : ''}`}>
        {/* Mobile Header */}
        {isMobile && (
          <div className="sticky top-0 bg-white border-b border-gray-200 z-20">
            <div className="flex items-center justify-between px-4 py-3">
              <button 
                onClick={() => navigate(-1)}
                className="p-2 -ml-2 text-gray-600"
              >
                <ChevronLeftIcon className="h-6 w-6" />
              </button>
              <h1 className="text-lg font-semibold text-gray-900">Shopping Cart</h1>
              <div className="w-10"></div>
            </div>
          </div>
        )}

        <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center">
          <ShoppingBagIcon className="h-24 w-24 text-gray-300 mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-8 max-w-md">
            Looks like you haven't added anything to your cart yet. Start shopping to fill it up!
          </p>
          <TouchButton
            onClick={() => navigate('/shop')}
            className="px-8 py-3"
          >
            Start Shopping
          </TouchButton>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gray-50 ${isMobile ? 'pb-20' : ''}`}>
      {/* Mobile Header */}
      {isMobile && (
        <div className="sticky top-0 bg-white border-b border-gray-200 z-20">
          <div className="flex items-center justify-between px-4 py-3">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 -ml-2 text-gray-600"
            >
              <ChevronLeftIcon className="h-6 w-6" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900">
              Cart ({cartItems.length} item{cartItems.length !== 1 ? 's' : ''})
            </h1>
            <button
              onClick={clearCart}
              className="text-sm text-red-600 font-medium"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      <div className={`${isMobile ? 'p-4' : 'max-w-7xl mx-auto p-6'}`}>
        <div className={`${isMobile ? '' : 'flex gap-8'}`}>
          {/* Cart Items */}
          <div className={`${isMobile ? 'mb-6' : 'flex-1'}`}>
            <div className="bg-white rounded-lg shadow-sm">
              {/* Desktop Header */}
              {!isMobile && (
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-gray-900">
                      Shopping Cart ({cartItems.length} items)
                    </h1>
                    <button
                      onClick={clearCart}
                      className="text-sm text-red-600 hover:text-red-700 font-medium"
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>
              )}

              {/* Items List */}
              <div className={`${isMobile ? 'p-4' : 'p-6'} space-y-4`}>
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className={`flex ${isMobile ? 'space-x-3' : 'space-x-4'} p-4 border border-gray-200 rounded-lg`}
                  >
                    {/* Product Image */}
                    <div className={`${isMobile ? 'w-20 h-20' : 'w-24 h-24'} flex-shrink-0`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <div className={`${isMobile ? 'mb-2' : 'mb-3'}`}>
                        <h3 className={`font-semibold text-gray-900 ${isMobile ? 'text-sm' : 'text-base'} truncate`}>
                          {item.name}
                        </h3>
                        <p className={`text-gray-600 ${isMobile ? 'text-xs' : 'text-sm'}`}>
                          {item.brand}
                        </p>
                        {(item.variant || item.color) && (
                          <p className={`text-gray-500 ${isMobile ? 'text-xs' : 'text-sm'}`}>
                            {[item.variant, item.color].filter(Boolean).join(' • ')}
                          </p>
                        )}
                      </div>

                      {/* Stock Status */}
                      <div className="mb-2">
                        {item.inStock ? (
                          <div className="flex items-center space-x-1">
                            <CheckCircleIcon className="h-4 w-4 text-green-500" />
                            <span className="text-xs text-green-700">In Stock</span>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-1">
                            <ExclamationTriangleIcon className="h-4 w-4 text-red-500" />
                            <span className="text-xs text-red-700">Out of Stock</span>
                          </div>
                        )}
                      </div>

                      {/* Price and Quantity */}
                      <div className={`flex items-center justify-between ${isMobile ? 'flex-col space-y-2' : ''}`}>
                        {/* Price */}
                        <div className={`flex items-center space-x-2 ${isMobile ? 'self-start' : ''}`}>
                          <span className={`font-semibold text-gray-900 ${isMobile ? 'text-sm' : 'text-base'}`}>
                            {formatPrice(item.price)}
                          </span>
                          {item.originalPrice && (
                            <span className={`text-gray-500 line-through ${isMobile ? 'text-xs' : 'text-sm'}`}>
                              {formatPrice(item.originalPrice)}
                            </span>
                          )}
                        </div>

                        {/* Quantity Controls */}
                        <div className={`flex items-center space-x-3 ${isMobile ? 'self-end' : ''}`}>
                          <div className="flex items-center border border-gray-300 rounded-lg">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1.5 text-gray-600 hover:text-gray-900"
                            >
                              <MinusIcon className="h-4 w-4" />
                            </button>
                            <span className="px-3 py-1.5 text-sm text-center min-w-[50px]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              disabled={item.quantity >= item.maxQuantity}
                              className="p-1.5 text-gray-600 hover:text-gray-900 disabled:opacity-50"
                            >
                              <PlusIcon className="h-4 w-4" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeItem(item.id)}
                            className="p-1.5 text-red-600 hover:text-red-700"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {/* Item Total */}
                      {!isMobile && (
                        <div className="mt-2 text-right">
                          <span className="text-sm text-gray-600">
                            Subtotal: {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className={`${isMobile ? '' : 'w-96'}`}>
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>

              {/* Promo Code */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-900">Promo Code</span>
                  {!showPromoInput && !appliedPromo && (
                    <button
                      onClick={() => setShowPromoInput(true)}
                      className="text-sm text-blue-600 hover:text-blue-700"
                    >
                      Add Code
                    </button>
                  )}
                </div>

                {showPromoInput && (
                  <div className="flex space-x-2 mb-3">
                    <input
                      type="text"
                      value={promocode}
                      onChange={(e) => setPromocode(e.target.value)}
                      placeholder="Enter promo code"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <TouchButton
                      variant="outline"
                      onClick={applyPromoCode}
                      disabled={!promocode.trim()}
                      className="px-4 py-2 text-sm"
                    >
                      Apply
                    </TouchButton>
                  </div>
                )}

                {appliedPromo && (
                  <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <TagIcon className="h-4 w-4 text-green-600" />
                      <span className="text-sm font-medium text-green-900">
                        {appliedPromo.code}
                      </span>
                      <span className="text-xs text-green-700">
                        ({appliedPromo.description})
                      </span>
                    </div>
                    <button
                      onClick={removePromoCode}
                      className="text-sm text-red-600 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Shipping Options */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-900 mb-3">Shipping Options</h3>
                <div className="space-y-2">
                  {shippingOptions.map((option) => (
                    <label
                      key={option.id}
                      className="flex items-center justify-between p-3 border border-gray-200 rounded-lg cursor-pointer hover:border-gray-300"
                    >
                      <div className="flex items-center space-x-3">
                        <input
                          type="radio"
                          name="shipping"
                          value={option.id}
                          checked={shippingOption === option.id}
                          onChange={(e) => setShippingOption(e.target.value)}
                          className="text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium text-gray-900">
                              {option.name}
                            </span>
                            <span className="text-sm font-semibold text-gray-900">
                              {option.price === 0 ? 'FREE' : formatPrice(option.price)}
                            </span>
                          </div>
                          <p className="text-xs text-gray-600">{option.duration}</p>
                          <p className="text-xs text-gray-500">{option.description}</p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Order Totals */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal ({cartItems.length} items)</span>
                  <span className="text-gray-900">{formatPrice(subtotal)}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">Discount</span>
                    <span className="text-green-600">-{formatPrice(discount)}</span>
                  </div>
                )}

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

                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-semibold text-gray-900">Total</span>
                    <span className="text-lg font-semibold text-gray-900">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <TouchButton
                onClick={() => navigate('/checkout')}
                className="w-full mb-4"
              >
                <CreditCardIcon className="h-5 w-5 mr-2" />
                Proceed to Checkout
              </TouchButton>

              {/* Continue Shopping */}
              <TouchButton
                variant="outline"
                onClick={() => navigate('/shop')}
                className="w-full"
              >
                Continue Shopping
              </TouchButton>

              {/* Security Notice */}
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start space-x-2">
                  <CheckCircleIcon className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-blue-800">
                    <p className="font-medium mb-1">Secure Checkout</p>
                    <p>Your payment information is protected with 256-bit SSL encryption.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Checkout */}
      {isMobile && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 safe-area-bottom">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm text-gray-600">Total ({cartItems.length} items)</p>
              <p className="text-lg font-semibold text-gray-900">{formatPrice(total)}</p>
            </div>
            <TouchButton
              onClick={() => navigate('/checkout')}
              className="px-6 py-3"
            >
              Checkout
            </TouchButton>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileCart;