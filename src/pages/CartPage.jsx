import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { formatCurrency } from '../lib/utils';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const CartPage = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [loading, setLoading] = useState(false);

  // Sample cart data (in real app, this would come from Redux/Context)
  const sampleCartData = [
    {
      _id: '1',
      name: 'Premium Wireless Headphones',
      price: 299.99,
      originalPrice: 399.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300',
      category: 'Audio',
      quantity: 2,
      inStock: true,
      maxQuantity: 10
    },
    {
      _id: '2',
      name: 'Gaming Mechanical Keyboard',
      price: 149.99,
      originalPrice: 199.99,
      image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300',
      category: 'Gaming',
      quantity: 1,
      inStock: true,
      maxQuantity: 5
    },
    {
      _id: '3',
      name: 'Smartphone Pro Max',
      price: 1199.99,
      originalPrice: 1299.99,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300',
      category: 'Smartphones',
      quantity: 1,
      inStock: false,
      maxQuantity: 2
    }
  ];

  // Available coupons
  const availableCoupons = [
    { code: 'SAVE10', discount: 10, type: 'percentage', minAmount: 100 },
    { code: 'WELCOME20', discount: 20, type: 'percentage', minAmount: 200 },
    { code: 'FLAT50', discount: 50, type: 'fixed', minAmount: 300 }
  ];

  useEffect(() => {
    // Load cart from localStorage or API
    const savedCart = localStorage.getItem('elecxo_cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    } else {
      // Use sample data for demo
      setCartItems(sampleCartData);
      localStorage.setItem('elecxo_cart', JSON.stringify(sampleCartData));
    }
  }, []);

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeItem(itemId);
      return;
    }

    const updatedItems = cartItems.map(item => {
      if (item._id === itemId) {
        const maxQty = item.maxQuantity || 10;
        return { ...item, quantity: Math.min(newQuantity, maxQty) };
      }
      return item;
    });

    setCartItems(updatedItems);
    localStorage.setItem('elecxo_cart', JSON.stringify(updatedItems));
    toast.success('Quantity updated');
  };

  const removeItem = (itemId) => {
    const updatedItems = cartItems.filter(item => item._id !== itemId);
    setCartItems(updatedItems);
    localStorage.setItem('elecxo_cart', JSON.stringify(updatedItems));
    toast.success('Item removed from cart');
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('elecxo_cart');
    setAppliedCoupon(null);
    toast.success('Cart cleared');
  };

  const applyCoupon = () => {
    const coupon = availableCoupons.find(c => c.code === couponCode.toUpperCase());
    
    if (!coupon) {
      toast.error('Invalid coupon code');
      return;
    }

    if (subtotal < coupon.minAmount) {
      toast.error(`Minimum order amount is ${formatCurrency(coupon.minAmount)} for this coupon`);
      return;
    }

    setAppliedCoupon(coupon);
    toast.success(`Coupon applied! You saved ${
      coupon.type === 'percentage' 
        ? `${coupon.discount}%` 
        : formatCurrency(coupon.discount)
    }`);
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
    toast.success('Coupon removed');
  };

  // Calculations
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const tax = subtotal * 0.08; // 8% tax
  
  let discount = 0;
  if (appliedCoupon) {
    discount = appliedCoupon.type === 'percentage' 
      ? subtotal * (appliedCoupon.discount / 100)
      : appliedCoupon.discount;
  }

  const total = subtotal + shipping + tax - discount;

  const proceedToCheckout = () => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    const outOfStockItems = cartItems.filter(item => !item.inStock);
    if (outOfStockItems.length > 0) {
      toast.error('Please remove out of stock items before checkout');
      return;
    }

    setLoading(true);
    // Simulate processing
    setTimeout(() => {
      setLoading(false);
      toast.success('Redirecting to checkout...');
      navigate('/checkout');
    }, 1500);
  };

  return (
    <>
      <Helmet>
        <title>Shopping Cart - Elecxo</title>
        <meta name="description" content="Review and manage items in your shopping cart. Secure checkout with multiple payment options." />
      </Helmet>
      
      <div className="min-h-screen bg-gray-50">
        <div className="container-custom py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
            <p className="text-gray-600">Review your items and proceed to checkout</p>
          </div>

          {cartItems.length === 0 ? (
            <Card className="text-center py-12">
              <div className="text-6xl mb-4">🛒</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h3>
              <p className="text-gray-600 mb-6">Looks like you haven't added anything to your cart yet</p>
              <Link to="/shop">
                <Button variant="primary" size="lg">Continue Shopping</Button>
              </Link>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                <Card>
                  <Card.Header>
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-semibold">Cart Items ({cartItems.length})</h3>
                      <Button variant="outline" onClick={clearCart}>
                        Clear Cart
                      </Button>
                    </div>
                  </Card.Header>
                  <Card.Content>
                    <div className="space-y-4">
                      {cartItems.map(item => (
                        <div key={item._id} className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-20 object-cover rounded-md"
                          />
                          
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h4 className="font-semibold text-gray-900">{item.name}</h4>
                                <p className="text-sm text-gray-600">{item.category}</p>
                              </div>
                              <button
                                onClick={() => removeItem(item._id)}
                                className="text-red-600 hover:text-red-800 text-sm font-medium"
                              >
                                Remove
                              </button>
                            </div>
                            
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="text-lg font-bold text-indigo-600">
                                  {formatCurrency(item.price)}
                                </span>
                                {item.originalPrice && (
                                  <span className="text-sm text-gray-500 line-through">
                                    {formatCurrency(item.originalPrice)}
                                  </span>
                                )}
                                {!item.inStock && <Badge variant="error">Out of Stock</Badge>}
                              </div>
                              
                              <div className="flex items-center gap-3">
                                <div className="flex items-center border border-gray-300 rounded-md">
                                  <button
                                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                    className="px-3 py-1 hover:bg-gray-100"
                                    disabled={!item.inStock}
                                  >
                                    -
                                  </button>
                                  <span className="px-3 py-1 border-l border-r border-gray-300">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                    className="px-3 py-1 hover:bg-gray-100"
                                    disabled={!item.inStock || item.quantity >= (item.maxQuantity || 10)}
                                  >
                                    +
                                  </button>
                                </div>
                                <span className="text-lg font-semibold">
                                  {formatCurrency(item.price * item.quantity)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card.Content>
                </Card>
              </div>

              {/* Order Summary */}
              <div className="space-y-6">
                {/* Coupon Code */}
                <Card>
                  <Card.Header>
                    <h3 className="text-lg font-semibold">Promo Code</h3>
                  </Card.Header>
                  <Card.Content>
                    {appliedCoupon ? (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-semibold text-green-800">{appliedCoupon.code}</p>
                            <p className="text-sm text-green-600">
                              {appliedCoupon.type === 'percentage' 
                                ? `${appliedCoupon.discount}% off` 
                                : `${formatCurrency(appliedCoupon.discount)} off`
                              }
                            </p>
                          </div>
                          <button
                            onClick={removeCoupon}
                            className="text-red-600 hover:text-red-800 text-sm"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                            placeholder="Enter coupon code"
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                          <Button variant="outline" onClick={applyCoupon}>
                            Apply
                          </Button>
                        </div>
                        <div className="text-xs text-gray-500">
                          Try: SAVE10, WELCOME20, or FLAT50
                        </div>
                      </div>
                    )}
                  </Card.Content>
                </Card>

                {/* Order Summary */}
                <Card>
                  <Card.Header>
                    <h3 className="text-lg font-semibold">Order Summary</h3>
                  </Card.Header>
                  <Card.Content>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>{formatCurrency(subtotal)}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span>Shipping</span>
                        <span>
                          {shipping === 0 ? (
                            <span className="text-green-600">Free</span>
                          ) : (
                            formatCurrency(shipping)
                          )}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span>Tax</span>
                        <span>{formatCurrency(tax)}</span>
                      </div>
                      
                      {appliedCoupon && (
                        <div className="flex justify-between text-green-600">
                          <span>Discount ({appliedCoupon.code})</span>
                          <span>-{formatCurrency(discount)}</span>
                        </div>
                      )}
                      
                      <div className="border-t pt-3">
                        <div className="flex justify-between font-bold text-lg">
                          <span>Total</span>
                          <span>{formatCurrency(total)}</span>
                        </div>
                      </div>
                      
                      {shipping === 0 && (
                        <p className="text-sm text-green-600">
                          🚚 You qualify for free shipping!
                        </p>
                      )}
                    </div>
                  </Card.Content>
                  <Card.Footer>
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full"
                      onClick={proceedToCheckout}
                      loading={loading}
                    >
                      {loading ? 'Processing...' : `Checkout ${formatCurrency(total)}`}
                    </Button>
                    <Link to="/shop" className="block mt-3">
                      <Button variant="outline" size="lg" className="w-full">
                        Continue Shopping
                      </Button>
                    </Link>
                  </Card.Footer>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartPage;