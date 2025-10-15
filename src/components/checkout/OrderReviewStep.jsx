import React from 'react';
import {
  CheckCircleIcon,
  TruckIcon,
  ClockIcon,
  MapPinIcon,
  CreditCardIcon,
  GiftIcon,
  PencilIcon
} from '@heroicons/react/24/outline';

const OrderReviewStep = ({ 
  formData, 
  cartItems, 
  calculations,
  deliveryMethods,
  onEdit, 
  onPlaceOrder, 
  processing 
}) => {
  const selectedDelivery = deliveryMethods.find(method => 
    method.id === formData.delivery.method
  );

  const paymentMethodLabels = {
    card: 'Credit/Debit Card',
    paypal: 'PayPal',
    apple_pay: 'Apple Pay'
  };

  const getCardDisplay = () => {
    if (formData.payment.method === 'card' && formData.payment.cardNumber) {
      const lastFour = formData.payment.cardNumber.replace(/\s/g, '').slice(-4);
      return `****${lastFour}`;
    }
    return paymentMethodLabels[formData.payment.method];
  };

  const formatAddress = (address) => {
    const parts = [
      address.address,
      address.apartment,
      address.city,
      address.state,
      address.zipCode,
      address.country
    ].filter(Boolean);
    
    return parts.join(', ');
  };

  const getBillingAddress = () => {
    if (formData.payment.billingAddressSame) {
      return formatAddress(formData.shipping);
    }
    return formatAddress(formData.payment.billingAddress);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          Review Your Order
        </h2>
        <p className="text-gray-600">
          Please review all the details below before placing your order.
        </p>
      </div>

      {/* Order Items */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900">Order Items</h3>
            <button
              onClick={() => onEdit('cart')}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center space-x-1"
            >
              <PencilIcon className="h-4 w-4" />
              <span>Edit Cart</span>
            </button>
          </div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {cartItems.map((item) => (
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

      {/* Shipping Information */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900 flex items-center space-x-2">
              <MapPinIcon className="h-5 w-5 text-gray-600" />
              <span>Shipping Address</span>
            </h3>
            <button
              onClick={() => onEdit('shipping')}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center space-x-1"
            >
              <PencilIcon className="h-4 w-4" />
              <span>Edit</span>
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="text-sm text-gray-900">
            <div className="font-medium">{formData.shipping.fullName}</div>
            <div className="mt-1 text-gray-600">
              {formatAddress(formData.shipping)}
            </div>
            {formData.shipping.phone && (
              <div className="mt-1 text-gray-600">
                Phone: {formData.shipping.phone}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delivery Method */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900 flex items-center space-x-2">
              <TruckIcon className="h-5 w-5 text-gray-600" />
              <span>Delivery Method</span>
            </h3>
            <button
              onClick={() => onEdit('delivery')}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center space-x-1"
            >
              <PencilIcon className="h-4 w-4" />
              <span>Edit</span>
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-gray-900">
                {selectedDelivery?.name}
              </div>
              <div className="text-sm text-gray-600 mt-1 flex items-center space-x-4">
                <span className="flex items-center space-x-1">
                  <ClockIcon className="h-4 w-4" />
                  <span>{selectedDelivery?.time}</span>
                </span>
                {selectedDelivery?.description && (
                  <span>{selectedDelivery.description}</span>
                )}
              </div>
            </div>
            <div className="text-sm font-medium text-gray-900">
              {selectedDelivery?.price === 0 ? 'Free' : `$${selectedDelivery?.price.toFixed(2)}`}
            </div>
          </div>
        </div>
      </div>

      {/* Payment Information */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-gray-900 flex items-center space-x-2">
              <CreditCardIcon className="h-5 w-5 text-gray-600" />
              <span>Payment Method</span>
            </h3>
            <button
              onClick={() => onEdit('payment')}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center space-x-1"
            >
              <PencilIcon className="h-4 w-4" />
              <span>Edit</span>
            </button>
          </div>
        </div>
        
        <div className="p-6 space-y-4">
          <div>
            <div className="font-medium text-gray-900">
              {getCardDisplay()}
            </div>
            {formData.payment.method === 'card' && formData.payment.nameOnCard && (
              <div className="text-sm text-gray-600 mt-1">
                {formData.payment.nameOnCard}
              </div>
            )}
          </div>
          
          <div>
            <div className="text-sm font-medium text-gray-700">Billing Address</div>
            <div className="text-sm text-gray-600 mt-1">
              {formData.payment.billingAddressSame ? (
                <span className="italic">Same as shipping address</span>
              ) : (
                getBillingAddress()
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Applied Promo Code */}
      {calculations.promoCode && calculations.discount > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <GiftIcon className="h-5 w-5 text-green-600" />
            <div>
              <div className="text-sm font-medium text-green-800">
                Promo Code Applied: {calculations.promoCode}
              </div>
              <div className="text-sm text-green-600">
                You saved ${calculations.discount.toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Order Summary */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h3>
        
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal ({cartItems.length} items)</span>
            <span className="text-gray-900">${calculations.subtotal.toFixed(2)}</span>
          </div>
          
          {calculations.discount > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-green-600">Discount</span>
              <span className="text-green-600">-${calculations.discount.toFixed(2)}</span>
            </div>
          )}
          
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Shipping</span>
            <span className="text-gray-900">
              {calculations.shipping === 0 ? 'Free' : `$${calculations.shipping.toFixed(2)}`}
            </span>
          </div>
          
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Tax</span>
            <span className="text-gray-900">${calculations.tax.toFixed(2)}</span>
          </div>
          
          <div className="border-t border-gray-200 pt-3">
            <div className="flex justify-between text-lg font-semibold">
              <span className="text-gray-900">Total</span>
              <span className="text-gray-900">${calculations.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Terms and Conditions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <CheckCircleIcon className="h-5 w-5 text-blue-600 mt-0.5" />
          <div className="text-sm">
            <p className="text-blue-800">
              By placing this order, you agree to our{' '}
              <button className="font-medium underline hover:text-blue-900">
                Terms of Service
              </button>{' '}
              and{' '}
              <button className="font-medium underline hover:text-blue-900">
                Privacy Policy
              </button>
              . You also acknowledge that you have read our{' '}
              <button className="font-medium underline hover:text-blue-900">
                Return Policy
              </button>
              .
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center pt-6 border-t border-gray-200">
        <button
          onClick={() => onEdit('payment')}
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
              <span>Processing Order...</span>
            </>
          ) : (
            <>
              <CheckCircleIcon className="h-5 w-5" />
              <span>Place Order - ${calculations.total.toFixed(2)}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default OrderReviewStep;