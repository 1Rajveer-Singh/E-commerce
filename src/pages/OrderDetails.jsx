import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeftIcon,
  TruckIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowPathIcon,
  MapPinIcon,
  CreditCardIcon,
  PrinterIcon,
  EnvelopeIcon,
  PhoneIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const OrderDetails = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trackingEvents, setTrackingEvents] = useState([]);

  const orderStatuses = {
    pending: { 
      label: 'Order Pending', 
      color: 'bg-yellow-100 text-yellow-800', 
      icon: ClockIcon,
      description: 'Your order is being processed'
    },
    confirmed: { 
      label: 'Order Confirmed', 
      color: 'bg-blue-100 text-blue-800', 
      icon: CheckCircleIcon,
      description: 'Your order has been confirmed and will be processed shortly'
    },
    processing: { 
      label: 'Processing', 
      color: 'bg-purple-100 text-purple-800', 
      icon: ArrowPathIcon,
      description: 'Your order is being prepared for shipment'
    },
    shipped: { 
      label: 'Shipped', 
      color: 'bg-indigo-100 text-indigo-800', 
      icon: TruckIcon,
      description: 'Your order is on its way'
    },
    delivered: { 
      label: 'Delivered', 
      color: 'bg-green-100 text-green-800', 
      icon: CheckCircleIcon,
      description: 'Your order has been delivered successfully'
    },
    cancelled: { 
      label: 'Cancelled', 
      color: 'bg-red-100 text-red-800', 
      icon: XCircleIcon,
      description: 'This order has been cancelled'
    }
  };

  useEffect(() => {
    const fetchOrderDetails = async () => {
      setLoading(true);
      try {
        // Simulate API call - replace with actual API
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock order data
        const mockOrder = {
          id: orderId,
          orderNumber: 'ORD001234',
          date: '2024-01-15T10:30:00Z',
          status: 'shipped',
          total: 299.99,
          subtotal: 249.99,
          shipping: 9.99,
          tax: 39.99,
          discount: 0,
          promoCode: null,
          estimatedDelivery: '2024-01-20',
          trackingNumber: 'TRK123456789',
          carrier: 'FedEx',
          items: [
            {
              id: 1,
              name: 'Wireless Bluetooth Headphones - Premium Sound Quality',
              image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
              price: 199.99,
              quantity: 1,
              size: 'One Size',
              color: 'Black',
              sku: 'WBH-001-BLK'
            },
            {
              id: 2,
              name: 'Premium Phone Case - Shockproof Design',
              image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400',
              price: 49.99,
              quantity: 1,
              size: 'iPhone 15 Pro',
              color: 'Clear',
              sku: 'PPC-002-CLR'
            }
          ],
          shippingAddress: {
            name: 'John Doe',
            address: '123 Main Street',
            apartment: 'Apt 4B',
            city: 'New York',
            state: 'NY',
            zipCode: '10001',
            country: 'United States',
            phone: '+1 (555) 123-4567'
          },
          billingAddress: {
            name: 'John Doe',
            address: '123 Main Street',
            apartment: 'Apt 4B',
            city: 'New York',
            state: 'NY',
            zipCode: '10001',
            country: 'United States'
          },
          paymentMethod: {
            type: 'card',
            last4: '4242',
            brand: 'visa'
          },
          notes: 'Please leave package with doorman if no one is home.'
        };

        // Mock tracking events
        const mockTrackingEvents = [
          {
            date: '2024-01-16T09:00:00Z',
            status: 'Order Confirmed',
            description: 'Your order has been confirmed and is being prepared.',
            location: 'Warehouse - New York, NY'
          },
          {
            date: '2024-01-16T14:30:00Z',
            status: 'Processing',
            description: 'Items are being picked and packed.',
            location: 'Fulfillment Center - New York, NY'
          },
          {
            date: '2024-01-17T08:15:00Z',
            status: 'Shipped',
            description: 'Package has been shipped via FedEx.',
            location: 'New York, NY',
            trackingNumber: 'TRK123456789'
          },
          {
            date: '2024-01-17T16:45:00Z',
            status: 'In Transit',
            description: 'Package is in transit to destination.',
            location: 'Philadelphia, PA'
          },
          {
            date: '2024-01-18T11:20:00Z',
            status: 'Out for Delivery',
            description: 'Package is out for delivery.',
            location: 'New York, NY'
          }
        ];

        setOrder(mockOrder);
        setTrackingEvents(mockTrackingEvents);
      } catch (error) {
        toast.error('Failed to load order details');
        navigate('/account/orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [orderId, navigate]);

  const handlePrint = () => {
    window.print();
  };

  const handleEmailReceipt = () => {
    toast.success('Receipt sent to your email');
  };

  const handleCancelOrder = () => {
    if (order.status === 'pending' || order.status === 'confirmed') {
      toast.success('Order cancellation requested');
      // In a real app, this would make an API call
    } else {
      toast.error('This order cannot be cancelled');
    }
  };

  const handleReorder = () => {
    toast.success('Items added to cart');
    // In a real app, this would add items to cart
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatAddress = (address) => {
    const parts = [
      address.address,
      address.apartment,
      `${address.city}, ${address.state} ${address.zipCode}`,
      address.country
    ].filter(Boolean);
    
    return parts.join('\n');
  };

  const canCancelOrder = order && (order.status === 'pending' || order.status === 'confirmed');
  const canTrackOrder = order && order.trackingNumber && (order.status === 'shipped' || order.status === 'delivered');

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

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <ExclamationTriangleIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Order Not Found</h2>
            <p className="text-gray-600 mb-6">The order you're looking for doesn't exist or may have been removed.</p>
            <Link
              to="/account/orders"
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200"
            >
              Back to Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const StatusIcon = ({ status }) => {
    const IconComponent = orderStatuses[status]?.icon || ClockIcon;
    return <IconComponent className="h-5 w-5" />;
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/account/orders')}
            className="flex items-center text-gray-600 hover:text-gray-800 transition-colors duration-200 mb-4"
          >
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Back to Orders
          </button>
          
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Order #{order.orderNumber}</h1>
              <p className="text-gray-600 mt-1">Placed on {formatDate(order.date)}</p>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePrint}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                <PrinterIcon className="h-4 w-4" />
                <span>Print</span>
              </button>
              
              <button
                onClick={handleEmailReceipt}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                <EnvelopeIcon className="h-4 w-4" />
                <span>Email</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Order Status */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Order Status</h2>
                  <span className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium ${orderStatuses[order.status]?.color}`}>
                    <StatusIcon status={order.status} />
                    <span>{orderStatuses[order.status]?.label}</span>
                  </span>
                </div>

                <div className="mb-6">
                  <p className="text-gray-600 mb-4">{orderStatuses[order.status]?.description}</p>
                  
                  {order.estimatedDelivery && order.status !== 'delivered' && order.status !== 'cancelled' && (
                    <div className="flex items-center space-x-2 text-sm">
                      <ClockIcon className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-600">
                        Estimated delivery: {formatDate(order.estimatedDelivery)}
                      </span>
                    </div>
                  )}

                  {canTrackOrder && (
                    <div className="flex items-center space-x-2 text-sm mt-2">
                      <TruckIcon className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-600">
                        Tracking: {order.trackingNumber} ({order.carrier})
                      </span>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  {canCancelOrder && (
                    <button
                      onClick={handleCancelOrder}
                      className="flex items-center space-x-2 px-4 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50 transition-colors duration-200"
                    >
                      <XCircleIcon className="h-4 w-4" />
                      <span>Cancel Order</span>
                    </button>
                  )}

                  {(order.status === 'delivered' || order.status === 'cancelled') && (
                    <button
                      onClick={handleReorder}
                      className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
                    >
                      <ArrowPathIcon className="h-4 w-4" />
                      <span>Reorder Items</span>
                    </button>
                  )}

                  {order.status !== 'cancelled' && (
                    <Link
                      to="/contact"
                      className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors duration-200"
                    >
                      <PhoneIcon className="h-4 w-4" />
                      <span>Contact Support</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>

            {/* Tracking Timeline */}
            {trackingEvents.length > 0 && (
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">Tracking Information</h2>
                  
                  <div className="space-y-4">
                    {trackingEvents.map((event, index) => (
                      <div key={index} className="flex space-x-4">
                        <div className="flex flex-col items-center">
                          <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-blue-600' : 'bg-gray-300'}`} />
                          {index < trackingEvents.length - 1 && (
                            <div className="w-0.5 h-12 bg-gray-200 mt-2" />
                          )}
                        </div>
                        
                        <div className="flex-1 min-w-0 pb-8">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-900">{event.status}</p>
                            <p className="text-sm text-gray-500">{formatDate(event.date)}</p>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                          {event.location && (
                            <p className="text-xs text-gray-500 mt-1">{event.location}</p>
                          )}
                          {event.trackingNumber && (
                            <p className="text-xs text-gray-500 mt-1">
                              Tracking: {event.trackingNumber}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Order Items */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Items Ordered</h2>
                
                <div className="divide-y divide-gray-200">
                  {order.items.map((item) => (
                    <div key={item.id} className="py-6 first:pt-0 last:pb-0">
                      <div className="flex space-x-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-medium text-gray-900 line-clamp-2">
                            {item.name}
                          </h3>
                          <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-600">
                            <span>SKU: {item.sku}</span>
                            <span>Size: {item.size}</span>
                            <span>Color: {item.color}</span>
                            <span>Quantity: {item.quantity}</span>
                          </div>
                          <div className="mt-2 text-lg font-semibold text-gray-900">
                            ${item.price.toFixed(2)}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Special Instructions */}
            {order.notes && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <InformationCircleIcon className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-medium text-blue-800">Special Instructions</h4>
                    <p className="text-sm text-blue-700 mt-1">{order.notes}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal ({order.items.length} items)</span>
                  <span className="text-gray-900">${order.subtotal.toFixed(2)}</span>
                </div>
                
                {order.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-600">
                      Discount {order.promoCode && `(${order.promoCode})`}
                    </span>
                    <span className="text-green-600">-${order.discount.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-gray-900">
                    {order.shipping === 0 ? 'Free' : `$${order.shipping.toFixed(2)}`}
                  </span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax</span>
                  <span className="text-gray-900">${order.tax.toFixed(2)}</span>
                </div>
                
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span className="text-gray-900">Total</span>
                    <span className="text-gray-900">${order.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <MapPinIcon className="h-5 w-5 text-gray-600" />
                <span>Shipping Address</span>
              </h3>
              
              <div className="text-sm text-gray-900 whitespace-pre-line">
                <div className="font-medium">{order.shippingAddress.name}</div>
                <div className="mt-1 text-gray-600">
                  {formatAddress(order.shippingAddress)}
                </div>
                {order.shippingAddress.phone && (
                  <div className="mt-2 text-gray-600">
                    Phone: {order.shippingAddress.phone}
                  </div>
                )}
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                <CreditCardIcon className="h-5 w-5 text-gray-600" />
                <span>Payment Method</span>
              </h3>
              
              <div className="text-sm">
                {order.paymentMethod.type === 'card' ? (
                  <div>
                    <div className="font-medium text-gray-900 capitalize">
                      {order.paymentMethod.brand} •••• {order.paymentMethod.last4}
                    </div>
                    <div className="text-gray-600 mt-1">
                      Billing address: {order.billingAddress.name}
                    </div>
                  </div>
                ) : (
                  <div className="font-medium text-gray-900">
                    {order.paymentMethod.type === 'paypal' ? 'PayPal' : 'Apple Pay'}
                  </div>
                )}
              </div>
            </div>

            {/* Customer Support */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h4 className="text-sm font-medium text-gray-900 mb-3">Need Help?</h4>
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
      </div>
    </div>
  );
};

export default OrderDetails;