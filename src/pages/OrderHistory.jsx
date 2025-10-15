import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ClockIcon,
  TruckIcon,
  CheckCircleIcon,
  XCircleIcon,
  EyeIcon,
  ArrowPathIcon,
  DocumentTextIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  MagnifyingGlassIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [expandedOrder, setExpandedOrder] = useState(null);

  const orderStatuses = {
    pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800', icon: ClockIcon },
    confirmed: { label: 'Confirmed', color: 'bg-blue-100 text-blue-800', icon: CheckCircleIcon },
    processing: { label: 'Processing', color: 'bg-purple-100 text-purple-800', icon: ArrowPathIcon },
    shipped: { label: 'Shipped', color: 'bg-indigo-100 text-indigo-800', icon: TruckIcon },
    delivered: { label: 'Delivered', color: 'bg-green-100 text-green-800', icon: CheckCircleIcon },
    cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-800', icon: XCircleIcon }
  };

  const filterOptions = [
    { value: 'all', label: 'All Orders' },
    { value: 'pending', label: 'Pending' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'processing', label: 'Processing' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'highest', label: 'Highest Amount' },
    { value: 'lowest', label: 'Lowest Amount' }
  ];

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      try {
        // Simulate API call - replace with actual API
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockOrders = [
          {
            id: 'ORD-2024-001',
            orderNumber: 'ORD001234',
            date: '2024-01-15',
            status: 'delivered',
            total: 299.99,
            itemCount: 3,
            estimatedDelivery: '2024-01-20',
            actualDelivery: '2024-01-19',
            trackingNumber: 'TRK123456789',
            items: [
              {
                id: 1,
                name: 'Wireless Headphones',
                image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300',
                price: 199.99,
                quantity: 1,
                size: 'One Size',
                color: 'Black'
              },
              {
                id: 2,
                name: 'Phone Case',
                image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300',
                price: 49.99,
                quantity: 2,
                size: 'iPhone 15',
                color: 'Clear'
              }
            ],
            shippingAddress: {
              name: 'John Doe',
              address: '123 Main Street',
              city: 'New York',
              state: 'NY',
              zipCode: '10001'
            },
            paymentMethod: 'Card ending in 4242'
          },
          {
            id: 'ORD-2024-002',
            orderNumber: 'ORD001235',
            date: '2024-01-10',
            status: 'shipped',
            total: 159.99,
            itemCount: 2,
            estimatedDelivery: '2024-01-17',
            trackingNumber: 'TRK987654321',
            items: [
              {
                id: 3,
                name: 'Bluetooth Speaker',
                image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300',
                price: 89.99,
                quantity: 1,
                size: 'One Size',
                color: 'Blue'
              },
              {
                id: 4,
                name: 'Charging Cable',
                image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300',
                price: 69.99,
                quantity: 1,
                size: '6ft',
                color: 'White'
              }
            ],
            shippingAddress: {
              name: 'John Doe',
              address: '123 Main Street',
              city: 'New York',
              state: 'NY',
              zipCode: '10001'
            },
            paymentMethod: 'PayPal'
          },
          {
            id: 'ORD-2024-003',
            orderNumber: 'ORD001236',
            date: '2024-01-08',
            status: 'processing',
            total: 89.99,
            itemCount: 1,
            estimatedDelivery: '2024-01-15',
            items: [
              {
                id: 5,
                name: 'Wireless Mouse',
                image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=300',
                price: 89.99,
                quantity: 1,
                size: 'One Size',
                color: 'Black'
              }
            ],
            shippingAddress: {
              name: 'John Doe',
              address: '123 Main Street',
              city: 'New York',
              state: 'NY',
              zipCode: '10001'
            },
            paymentMethod: 'Card ending in 4242'
          }
        ];

        setOrders(mockOrders);
      } catch (error) {
        toast.error('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const filteredOrders = orders
    .filter(order => {
      if (filter === 'all') return true;
      return order.status === filter;
    })
    .filter(order => {
      if (!searchTerm) return true;
      return order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
             order.items.some(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.date) - new Date(a.date);
        case 'oldest':
          return new Date(a.date) - new Date(b.date);
        case 'highest':
          return b.total - a.total;
        case 'lowest':
          return a.total - b.total;
        default:
          return 0;
      }
    });

  const handleReorder = (orderId) => {
    const order = orders.find(o => o.id === orderId);
    if (order) {
      toast.success('Items added to cart');
      // In a real app, this would add items to cart
    }
  };

  const handleTrackOrder = (trackingNumber) => {
    // In a real app, this would open a tracking popup or redirect to carrier's site
    toast.info(`Tracking order: ${trackingNumber}`);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const StatusIcon = ({ status }) => {
    const IconComponent = orderStatuses[status]?.icon || ClockIcon;
    return <IconComponent className="h-4 w-4" />;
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
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Order History</h1>
          <p className="text-gray-600">Track and manage your orders</p>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search orders or products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative">
                <FunnelIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="pl-10 pr-8 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
                >
                  {filterOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <DocumentTextIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {filter === 'all' ? 'No orders found' : `No ${filter} orders`}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm 
                ? 'Try adjusting your search or filters'
                : 'Start shopping to see your orders here'
              }
            </p>
            <Link
              to="/shop"
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
                {/* Order Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          Order #{order.orderNumber}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Placed on {formatDate(order.date)}
                        </p>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${orderStatuses[order.status]?.color}`}>
                          <StatusIcon status={order.status} />
                          <span>{orderStatuses[order.status]?.label}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="text-right">
                        <div className="text-lg font-semibold text-gray-900">
                          ${order.total.toFixed(2)}
                        </div>
                        <div className="text-sm text-gray-600">
                          {order.itemCount} item{order.itemCount !== 1 ? 's' : ''}
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <button
                          onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                          className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-700 hover:text-gray-900 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200"
                        >
                          <EyeIcon className="h-4 w-4" />
                          <span>Details</span>
                          {expandedOrder === order.id ? (
                            <ChevronUpIcon className="h-4 w-4" />
                          ) : (
                            <ChevronDownIcon className="h-4 w-4" />
                          )}
                        </button>

                        {order.status === 'shipped' && order.trackingNumber && (
                          <button
                            onClick={() => handleTrackOrder(order.trackingNumber)}
                            className="flex items-center space-x-1 px-3 py-1 text-sm text-blue-600 hover:text-blue-700 border border-blue-300 rounded-md hover:bg-blue-50 transition-colors duration-200"
                          >
                            <TruckIcon className="h-4 w-4" />
                            <span>Track</span>
                          </button>
                        )}

                        {(order.status === 'delivered' || order.status === 'cancelled') && (
                          <button
                            onClick={() => handleReorder(order.id)}
                            className="flex items-center space-x-1 px-3 py-1 text-sm text-green-600 hover:text-green-700 border border-green-300 rounded-md hover:bg-green-50 transition-colors duration-200"
                          >
                            <ArrowPathIcon className="h-4 w-4" />
                            <span>Reorder</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Status Timeline */}
                  {(order.status === 'shipped' || order.status === 'delivered') && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        {order.trackingNumber && (
                          <>
                            <TruckIcon className="h-4 w-4" />
                            <span>Tracking: {order.trackingNumber}</span>
                            <span>•</span>
                          </>
                        )}
                        {order.status === 'delivered' ? (
                          <span>Delivered on {formatDate(order.actualDelivery)}</span>
                        ) : (
                          <span>Expected delivery: {formatDate(order.estimatedDelivery)}</span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Expanded Order Details */}
                {expandedOrder === order.id && (
                  <div className="p-6 bg-gray-50 border-t border-gray-200">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Items */}
                      <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-4">Items Ordered</h4>
                        <div className="space-y-4">
                          {order.items.map((item) => (
                            <div key={item.id} className="flex space-x-4">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="w-16 h-16 object-cover rounded-lg"
                              />
                              <div className="flex-1 min-w-0">
                                <h5 className="text-sm font-medium text-gray-900 line-clamp-2">
                                  {item.name}
                                </h5>
                                <p className="text-xs text-gray-600 mt-1">
                                  {item.size} • {item.color} • Qty: {item.quantity}
                                </p>
                                <p className="text-sm font-medium text-gray-900 mt-1">
                                  ${item.price.toFixed(2)}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Order Info */}
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-sm font-medium text-gray-900 mb-2">Shipping Address</h4>
                          <div className="text-sm text-gray-600">
                            <div>{order.shippingAddress.name}</div>
                            <div>{order.shippingAddress.address}</div>
                            <div>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</div>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-sm font-medium text-gray-900 mb-2">Payment Method</h4>
                          <p className="text-sm text-gray-600">{order.paymentMethod}</p>
                        </div>

                        {order.status === 'cancelled' && (
                          <div>
                            <h4 className="text-sm font-medium text-gray-900 mb-2">Cancellation</h4>
                            <p className="text-sm text-gray-600">
                              This order was cancelled on {formatDate(order.date)}.
                              Your payment has been refunded.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;