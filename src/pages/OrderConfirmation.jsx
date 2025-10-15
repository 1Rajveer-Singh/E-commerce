import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  CheckCircleIcon,
  TruckIcon,
  CalendarIcon,
  MapPinIcon,
  CreditCardIcon,
  ReceiptPercentIcon,
  PrinterIcon,
  ShareIcon,
  EnvelopeIcon,
  PhoneIcon
} from '@heroicons/react/24/outline';

const OrderConfirmation = () => {
  const location = useLocation();
  const [orderData, setOrderData] = useState(null);
  const [estimatedDelivery, setEstimatedDelivery] = useState('');

  useEffect(() => {
    // Get order data from location state or localStorage
    const data = location.state?.orderData || JSON.parse(localStorage.getItem('lastOrder') || '{}');
    setOrderData(data);

    // Calculate estimated delivery date
    if (data?.delivery?.method) {
      const deliveryDays = getDeliveryDays(data.delivery.method);
      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + deliveryDays);
      setEstimatedDelivery(deliveryDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }));
    }

    // Clear cart after successful order
    localStorage.removeItem('cart');
  }, [location]);

  const getDeliveryDays = (method) => {
    const deliveryTimes = {
      standard: 7,
      express: 3,
      overnight: 1
    };
    return deliveryTimes[method] || 7;
  };

  const handlePrint = () => {
    window.print();
  };

  const handleEmailReceipt = () => {
    // In a real app, this would trigger an email
    alert('Receipt has been sent to your email address.');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Fashion Store Order',
        text: `Order #${orderData?.orderNumber} placed successfully!`,
        url: window.location.href
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert('Order link copied to clipboard!');
    }
  };

  if (!orderData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Order Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            We couldn't find your order details.
          </p>
          <Link
            to="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200"
          >
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircleIcon className="w-12 h-12 text-green-600" />
            </div>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Order Confirmed!
          </h1>
          
          <p className="text-xl text-gray-600 mb-2">
            Thank you for your purchase, {orderData.shipping?.fullName}
          </p>
          
          <div className="bg-white border border-gray-200 rounded-lg p-6 inline-block">
            <div className="text-sm text-gray-600 mb-1">Order Number</div>
            <div className="text-2xl font-mono font-semibold text-gray-900">
              #{orderData.orderNumber}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4 mb-12">
          <button
            onClick={handlePrint}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
          >
            <PrinterIcon className="h-4 w-4" />
            <span>Print Receipt</span>
          </button>
          
          <button
            onClick={handleEmailReceipt}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
          >
            <EnvelopeIcon className="h-4 w-4" />
            <span>Email Receipt</span>
          </button>
          
          <button
            onClick={handleShare}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
          >
            <ShareIcon className="h-4 w-4" />
            <span>Share</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Information */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900 flex items-center space-x-2">
                  <TruckIcon className="h-5 w-5 text-gray-600" />
                  <span>Delivery Information</span>
                </h3>
              </div>
              
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">
                      Shipping Address
                    </div>
                    <div className="text-sm text-gray-900">
                      <div className="font-medium">{orderData.shipping?.fullName}</div>
                      <div>{orderData.shipping?.address}</div>
                      {orderData.shipping?.apartment && (
                        <div>{orderData.shipping.apartment}</div>
                      )}
                      <div>
                        {orderData.shipping?.city}, {orderData.shipping?.state} {orderData.shipping?.zipCode}
                      </div>
                      <div>{orderData.shipping?.country}</div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-sm font-medium text-gray-700 mb-2">
                      Estimated Delivery
                    </div>
                    <div className="flex items-center space-x-2">
                      <CalendarIcon className="h-4 w-4 text-gray-600" />
                      <span className="text-sm text-gray-900 font-medium">
                        {estimatedDelivery}
                      </span>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      via {orderData.delivery?.methodName}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">
                  Items Ordered
                </h3>
              </div>
              
              <div className="divide-y divide-gray-200">
                {orderData.items?.map((item) => (
                  <div key={item.id} className="p-6 flex space-x-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium text-gray-900">
                        {item.name}
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Size: {item.size} • Color: {item.color}
                      </p>
                      <p className="text-sm text-gray-600">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <div className="text-sm font-medium text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900 flex items-center space-x-2">
                  <CreditCardIcon className="h-5 w-5 text-gray-600" />
                  <span>Payment Method</span>
                </h3>
              </div>
              
              <div className="p-6">
                <div className="text-sm">
                  <div className="font-medium text-gray-900 mb-1">
                    {orderData.payment?.methodDisplay}
                  </div>
                  <div className="text-gray-600">
                    Transaction ID: {orderData.transactionId}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">
                  Order Summary
                </h3>
              </div>
              
              <div className="p-6 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    Subtotal ({orderData.items?.length} items)
                  </span>
                  <span className="text-gray-900">${orderData.calculations?.subtotal?.toFixed(2)}</span>
                </div>
                
                {orderData.calculations?.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">Discount</span>
                    <span className="text-green-600">-${orderData.calculations.discount.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-gray-900">
                    {orderData.calculations?.shipping === 0 ? 'Free' : `$${orderData.calculations?.shipping?.toFixed(2)}`}
                  </span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax</span>
                  <span className="text-gray-900">${orderData.calculations?.tax?.toFixed(2)}</span>
                </div>
                
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span className="text-gray-900">Total</span>
                    <span className="text-gray-900">${orderData.calculations?.total?.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Applied Promo Code */}
            {orderData.calculations?.promoCode && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <ReceiptPercentIcon className="h-5 w-5 text-green-600" />
                  <div>
                    <div className="text-sm font-medium text-green-800">
                      Promo Applied: {orderData.calculations.promoCode}
                    </div>
                    <div className="text-sm text-green-600">
                      You saved ${orderData.calculations.discount?.toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Order Tracking */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="text-sm font-medium text-blue-800 mb-2">
                Order Tracking
              </h4>
              <p className="text-sm text-blue-700 mb-3">
                You'll receive tracking information via email once your order ships.
              </p>
              <Link
                to="/account/orders"
                className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-500"
              >
                View Order Status
                <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Customer Support */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">
                Need Help?
              </h4>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <PhoneIcon className="h-4 w-4" />
                  <span>1-800-FASHION (327-4466)</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <EnvelopeIcon className="h-4 w-4" />
                  <span>support@fashionstore.com</span>
                </div>
              </div>
              <div className="mt-3">
                <Link
                  to="/contact"
                  className="text-sm font-medium text-blue-600 hover:text-blue-500"
                >
                  Contact Support →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Shopping */}
        <div className="text-center mt-12">
          <div className="bg-white border border-gray-200 rounded-lg p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              What's Next?
            </h3>
            <p className="text-gray-600 mb-6">
              Continue browsing our latest collection while we prepare your order.
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                to="/shop"
                className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200"
              >
                Continue Shopping
              </Link>
              <Link
                to="/account/orders"
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-md hover:bg-gray-50 transition-colors duration-200"
              >
                Track Your Order
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;