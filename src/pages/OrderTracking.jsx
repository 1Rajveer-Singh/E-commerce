import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MagnifyingGlassIcon,
  TruckIcon,
  CheckCircleIcon,
  ClockIcon,
  MapPinIcon,
  CalendarIcon,
  InformationCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const OrderTracking = () => {
  const [trackingInput, setTrackingInput] = useState('');
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrackOrder = async (e) => {
    e.preventDefault();
    
    if (!trackingInput.trim()) {
      setError('Please enter an order number or tracking number');
      return;
    }

    setLoading(true);
    setError('');
    setTrackingData(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock tracking data - in a real app, this would come from API
      const mockTrackingData = {
        orderNumber: 'ORD001234',
        trackingNumber: 'TRK123456789',
        carrier: 'FedEx',
        status: 'in_transit',
        estimatedDelivery: '2024-01-20T17:00:00Z',
        shippingAddress: {
          name: 'John Doe',
          address: '123 Main Street, Apt 4B',
          city: 'New York',
          state: 'NY',
          zipCode: '10001'
        },
        events: [
          {
            id: 1,
            date: '2024-01-16T09:00:00Z',
            status: 'Order Placed',
            description: 'Your order has been received and is being processed.',
            location: 'Fashion Store - New York, NY',
            completed: true
          },
          {
            id: 2,
            date: '2024-01-16T14:30:00Z',
            status: 'Order Confirmed',
            description: 'Your order has been confirmed and payment processed.',
            location: 'Fashion Store - New York, NY',
            completed: true
          },
          {
            id: 3,
            date: '2024-01-17T08:15:00Z',
            status: 'Shipped',
            description: 'Your package has been shipped and is on its way.',
            location: 'New York, NY',
            completed: true
          },
          {
            id: 4,
            date: '2024-01-17T16:45:00Z',
            status: 'In Transit',
            description: 'Package is in transit to the destination facility.',
            location: 'Philadelphia, PA',
            completed: true
          },
          {
            id: 5,
            date: '2024-01-18T11:20:00Z',
            status: 'Out for Delivery',
            description: 'Package is out for delivery and will arrive today.',
            location: 'New York, NY',
            completed: false,
            current: true
          },
          {
            id: 6,
            date: '2024-01-18T17:00:00Z',
            status: 'Delivered',
            description: 'Package has been delivered successfully.',
            location: 'New York, NY',
            completed: false
          }
        ]
      };

      // Simulate different responses based on input
      if (trackingInput.toLowerCase().includes('invalid') || trackingInput.toLowerCase().includes('error')) {
        setError('Order or tracking number not found. Please check your information and try again.');
        return;
      }

      setTrackingData(mockTrackingData);
    } catch (error) {
      setError('Unable to fetch tracking information. Please try again later.');
    } finally {
      setLoading(false);
    }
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

  const getStatusIcon = (event) => {
    if (event.completed) {
      return <CheckCircleIcon className="h-6 w-6 text-green-600" />;
    } else if (event.current) {
      return <div className="h-6 w-6 rounded-full bg-blue-600 flex items-center justify-center">
        <div className="h-3 w-3 rounded-full bg-white animate-pulse" />
      </div>;
    } else {
      return <ClockIcon className="h-6 w-6 text-gray-300" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <TruckIcon className="h-16 w-16 text-blue-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Track Your Order</h1>
          <p className="text-gray-600">
            Enter your order number or tracking number to get the latest updates on your shipment.
          </p>
        </div>

        {/* Tracking Form */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <form onSubmit={handleTrackOrder} className="space-y-4">
            <div>
              <label htmlFor="tracking" className="block text-sm font-medium text-gray-700 mb-2">
                Order Number or Tracking Number
              </label>
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  id="tracking"
                  value={trackingInput}
                  onChange={(e) => {
                    setTrackingInput(e.target.value);
                    setError('');
                  }}
                  placeholder="Enter ORD123456 or TRK987654321"
                  className="pl-10 pr-4 py-3 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              {error && (
                <p className="mt-2 text-sm text-red-600">{error}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Tracking...</span>
                </>
              ) : (
                <>
                  <MagnifyingGlassIcon className="h-5 w-5" />
                  <span>Track Order</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
            <div className="flex items-start space-x-3">
              <InformationCircleIcon className="h-5 w-5 text-blue-600 mt-0.5" />
              <div className="text-sm text-blue-700">
                <p className="font-medium mb-1">Tracking Tips:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Order numbers start with "ORD" (e.g., ORD123456)</li>
                  <li>Tracking numbers start with "TRK" (e.g., TRK987654321)</li>
                  <li>Tracking information is updated every few hours</li>
                  <li>Orders typically ship within 1-2 business days</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Tracking Results */}
        {trackingData && (
          <div className="space-y-8">
            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    Order #{trackingData.orderNumber}
                  </h2>
                  <p className="text-gray-600">
                    Tracking: {trackingData.trackingNumber} ({trackingData.carrier})
                  </p>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <CalendarIcon className="h-4 w-4" />
                    <span>Est. Delivery: {formatDate(trackingData.estimatedDelivery)}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Shipping Address</h3>
                  <div className="text-sm text-gray-600">
                    <div className="font-medium">{trackingData.shippingAddress.name}</div>
                    <div>{trackingData.shippingAddress.address}</div>
                    <div>
                      {trackingData.shippingAddress.city}, {trackingData.shippingAddress.state} {trackingData.shippingAddress.zipCode}
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Package Status</h3>
                  <div className="flex items-center space-x-2">
                    {trackingData.events.find(e => e.current) ? (
                      <div className="flex items-center space-x-2 text-blue-600">
                        <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                        <span className="font-medium">
                          {trackingData.events.find(e => e.current)?.status}
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2 text-green-600">
                        <CheckCircleIcon className="h-5 w-5" />
                        <span className="font-medium">Delivered</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Tracking Timeline */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Tracking Timeline</h3>
              
              <div className="space-y-6">
                {trackingData.events.map((event, index) => (
                  <div key={event.id} className="flex space-x-4">
                    {/* Timeline Icon */}
                    <div className="flex flex-col items-center">
                      {getStatusIcon(event)}
                      {index < trackingData.events.length - 1 && (
                        <div className={`w-0.5 h-16 mt-2 ${
                          event.completed ? 'bg-green-200' : 'bg-gray-200'
                        }`} />
                      )}
                    </div>
                    
                    {/* Event Details */}
                    <div className="flex-1 min-w-0 pb-8">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <h4 className={`text-lg font-medium ${
                          event.completed ? 'text-gray-900' : 
                          event.current ? 'text-blue-600' : 'text-gray-400'
                        }`}>
                          {event.status}
                        </h4>
                        <p className={`text-sm mt-1 sm:mt-0 ${
                          event.completed ? 'text-gray-500' : 
                          event.current ? 'text-blue-500' : 'text-gray-400'
                        }`}>
                          {event.completed ? formatDate(event.date) : 'Estimated'}
                        </p>
                      </div>
                      
                      <p className={`text-sm mt-2 ${
                        event.completed ? 'text-gray-600' : 
                        event.current ? 'text-blue-600' : 'text-gray-400'
                      }`}>
                        {event.description}
                      </p>
                      
                      {event.location && (
                        <div className="flex items-center space-x-1 mt-2">
                          <MapPinIcon className={`h-4 w-4 ${
                            event.completed ? 'text-gray-400' : 
                            event.current ? 'text-blue-400' : 'text-gray-300'
                          }`} />
                          <p className={`text-xs ${
                            event.completed ? 'text-gray-500' : 
                            event.current ? 'text-blue-500' : 'text-gray-400'
                          }`}>
                            {event.location}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Actions */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <h4 className="text-lg font-medium text-gray-900 mb-4">Need Help?</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link
                  to={`/account/orders/${trackingData.orderNumber.toLowerCase()}`}
                  className="flex items-center justify-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
                >
                  <span>View Full Order Details</span>
                </Link>
                
                <Link
                  to="/contact"
                  className="flex items-center justify-center space-x-2 px-4 py-3 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors duration-200"
                >
                  <span>Contact Customer Support</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Additional Information */}
        <div className="mt-12">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Frequently Asked Questions</h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-gray-900">How often is tracking information updated?</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Tracking information is updated every few hours. Some carriers may have delays in updating their systems.
                </p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900">What if my tracking information isn't showing up?</h4>
                <p className="text-sm text-gray-600 mt-1">
                  It can take 24-48 hours for tracking information to appear after your order ships. If you still don't see updates after this time, please contact customer support.
                </p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900">Can I change my delivery address?</h4>
                <p className="text-sm text-gray-600 mt-1">
                  Once your order has shipped, you may be able to redirect it through the carrier's website. Contact customer support for assistance.
                </p>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
              <div className="flex items-start space-x-3">
                <ExclamationTriangleIcon className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div className="text-sm text-yellow-700">
                  <p className="font-medium">Weather Delays</p>
                  <p className="mt-1">
                    Severe weather conditions may cause shipping delays. We'll keep you updated if your delivery is affected.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;