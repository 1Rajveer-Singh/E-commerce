import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingCartIcon,
  TrashIcon,
  MinusIcon,
  PlusIcon,
  HeartIcon,
  ArrowLeftIcon,
  TruckIcon,
  CurrencyDollarIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const ShoppingCart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);

  // Mock cart data - in a real app, this would come from context or API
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
        stock: 25,
        variant: 'Natural Titanium, 256GB',
        brand: 'Apple'
      },
      {
        id: 2,
        productId: 4,
        name: 'Sony WH-1000XM5',
        price: 399,
        salePrice: 299,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300',
        quantity: 2,
        stock: 35,
        variant: 'Black',
        brand: 'Sony'
      },
      {
        id: 3,
        productId: 5,
        name: 'Nike Air Max 270',
        price: 150,
        salePrice: 119,
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300',
        quantity: 1,
        stock: 50,
        variant: 'White/Black, Size 10',
        brand: 'Nike'
      }
    ];

    setTimeout(() => {
      setCartItems(mockCartItems);
      setLoading(false);
    }, 500);
  }, []);

  // Available promo codes
  const promoCodes = {
    'SAVE10': { discount: 0.10, type: 'percentage', description: '10% off' },
    'WELCOME20': { discount: 0.20, type: 'percentage', description: '20% off for new customers' },
    'FREESHIP': { discount: 15, type: 'flat', description: 'Free shipping' },
    'SAVE50': { discount: 50, type: 'flat', description: '$50 off orders over $500' }
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) return;
    
    const item = cartItems.find(item => item.id === itemId);
    if (newQuantity > item.stock) {
      toast.error(`Only ${item.stock} items available in stock`);
      return;
    }

    setCartItems(items =>
      items.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
    toast.success('Cart updated');
  };

  const removeItem = (itemId) => {
    setCartItems(items => items.filter(item => item.id !== itemId));
    toast.success('Item removed from cart');
  };

  const moveToWishlist = (itemId) => {
    const item = cartItems.find(item => item.id === itemId);
    removeItem(itemId);
    toast.success(`${item.name} moved to wishlist`);
  };

  const applyPromoCode = () => {
    if (!promoCode.trim()) {
      toast.error('Please enter a promo code');
      return;
    }

    const code = promoCode.toUpperCase().trim();
    const promo = promoCodes[code];

    if (!promo) {
      toast.error('Invalid promo code');
      return;
    }

    if (appliedPromo && appliedPromo.code === code) {
      toast.error('This promo code is already applied');
      return;
    }

    // Check minimum order requirements for certain codes
    const subtotal = getSubtotal();
    if (code === 'SAVE50' && subtotal < 500) {
      toast.error('This promo code requires a minimum order of $500');
      return;
    }

    setAppliedPromo({ ...promo, code });
    setPromoCode('');
    toast.success(`Promo code "${code}" applied successfully!`);
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    toast.success('Promo code removed');
  };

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
    } else {
      return appliedPromo.discount;
    }
  };

  const getShipping = () => {
    const subtotal = getSubtotal();
    const freeShippingThreshold = 50;
    
    // Check if promo code provides free shipping
    if (appliedPromo && appliedPromo.code === 'FREESHIP') {
      return 0;
    }
    
    // Free shipping for orders over threshold
    if (subtotal >= freeShippingThreshold) {
      return 0;
    }
    
    return 9.99;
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
    const shipping = getShipping();
    const tax = getTax();
    return Math.max(0, subtotal - discount + shipping + tax);
  };

  const clearCart = () => {
    setCartItems([]);
    setAppliedPromo(null);
    toast.success('Cart cleared');
  };

  const proceedToCheckout = () => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    navigate('/checkout');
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

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center text-gray-600 hover:text-gray-800 transition-colors duration-200"
            >
              <ArrowLeftIcon className="h-5 w-5 mr-2" />
              Continue Shopping
            </button>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 flex items-center">
            <ShoppingCartIcon className="h-8 w-8 mr-3" />
            Shopping Cart
          </h1>
          
          <div className="text-right">
            <p className="text-sm text-gray-600">
              {cartItems.length} item(s) in cart
            </p>
            {cartItems.length > 0 && (
              <button
                onClick={clearCart}
                className="text-sm text-red-600 hover:text-red-800 underline"
              >
                Clear cart
              </button>
            )}
          </div>
        </div>

        {cartItems.length === 0 ? (
          /* Empty Cart State */
          <div className="text-center py-16">
            <ShoppingCartIcon className="h-24 w-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Looks like you haven't added anything to your cart yet. 
              Start shopping to fill it up!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/products"
                className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
              >
                Browse Products
              </Link>
              <Link
                to="/categories"
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-md hover:bg-gray-50 transition-colors duration-200 font-medium"
              >
                Shop by Category
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Product Image */}
                    <div className="flex-shrink-0">
                      <Link to={`/product/${item.productId}`}>
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-24 h-24 object-cover rounded-lg hover:opacity-80 transition-opacity duration-200"
                        />
                      </Link>
                    </div>

                    {/* Product Info */}
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row justify-between">
                        <div className="flex-1">
                          <Link
                            to={`/product/${item.productId}`}
                            className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-200"
                          >
                            {item.name}
                          </Link>
                          
                          <p className="text-sm text-gray-600 mt-1">
                            Brand: {item.brand}
                          </p>
                          
                          {item.variant && (
                            <p className="text-sm text-gray-600">
                              {item.variant}
                            </p>
                          )}

                          <div className="flex items-center space-x-2 mt-2">
                            {item.salePrice ? (
                              <>
                                <span className="text-lg font-bold text-red-600">
                                  ${item.salePrice}
                                </span>
                                <span className="text-sm text-gray-500 line-through">
                                  ${item.price}
                                </span>
                              </>
                            ) : (
                              <span className="text-lg font-bold text-gray-900">
                                ${item.price}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Quantity and Actions */}
                        <div className="flex flex-col items-end space-y-3 mt-4 sm:mt-0">
                          {/* Quantity Controls */}
                          <div className="flex items-center border border-gray-300 rounded-md">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <MinusIcon className="h-4 w-4" />
                            </button>
                            <span className="px-4 py-2 border-x border-gray-300 min-w-[3rem] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              disabled={item.quantity >= item.stock}
                              className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <PlusIcon className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="text-sm text-gray-600">
                            {item.stock} in stock
                          </div>

                          {/* Item Total */}
                          <div className="text-lg font-semibold text-gray-900">
                            ${((item.salePrice || item.price) * item.quantity).toFixed(2)}
                          </div>

                          {/* Action Buttons */}
                          <div className="flex space-x-2">
                            <button
                              onClick={() => moveToWishlist(item.id)}
                              className="flex items-center justify-center p-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200"
                              title="Move to wishlist"
                            >
                              <HeartIcon className="h-4 w-4 text-gray-600" />
                            </button>
                            
                            <button
                              onClick={() => removeItem(item.id)}
                              className="flex items-center justify-center p-2 border border-red-300 rounded-md text-red-600 hover:bg-red-50 transition-colors duration-200"
                              title="Remove item"
                            >
                              <TrashIcon className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Order Summary
                </h3>

                {/* Promo Code */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Promo Code
                  </label>
                  {appliedPromo ? (
                    <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-md p-3">
                      <div>
                        <span className="text-sm font-medium text-green-800">
                          {appliedPromo.code}
                        </span>
                        <p className="text-xs text-green-600">
                          {appliedPromo.description}
                        </p>
                      </div>
                      <button
                        onClick={removePromoCode}
                        className="text-green-600 hover:text-green-800"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Enter code"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={applyPromoCode}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                </div>

                {/* Cost Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${getSubtotal().toFixed(2)}</span>
                  </div>

                  {appliedPromo && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount ({appliedPromo.code})</span>
                      <span>-${getDiscount().toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-gray-600">
                    <div className="flex items-center space-x-1">
                      <TruckIcon className="h-4 w-4" />
                      <span>Shipping</span>
                    </div>
                    <span>
                      {getShipping() === 0 ? 'FREE' : `$${getShipping().toFixed(2)}`}
                    </span>
                  </div>

                  {getShipping() === 0 && getSubtotal() >= 50 && !appliedPromo?.code === 'FREESHIP' && (
                    <div className="text-xs text-green-600 text-right">
                      Free shipping on orders over $50
                    </div>
                  )}

                  <div className="flex justify-between text-gray-600">
                    <span>Tax</span>
                    <span>${getTax().toFixed(2)}</span>
                  </div>

                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between text-lg font-semibold text-gray-900">
                      <span>Total</span>
                      <span>${getTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={proceedToCheckout}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium flex items-center justify-center space-x-2"
                >
                  <CurrencyDollarIcon className="h-5 w-5" />
                  <span>Proceed to Checkout</span>
                </button>

                {/* Security Note */}
                <div className="mt-4 text-xs text-gray-500 text-center">
                  <span className="flex items-center justify-center space-x-1">
                    <span>🔒</span>
                    <span>Secure checkout with SSL encryption</span>
                  </span>
                </div>

                {/* Continue Shopping */}
                <div className="mt-4 text-center">
                  <Link
                    to="/products"
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    ← Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShoppingCart;