import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { 
  Button, 
  Card, 
  Badge, 
  Spinner,
  Input,
  Modal,
  Progress 
} from '../../components/ui';
import { 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Search, 
  Filter,
  Download,
  RefreshCw,
  Eye,
  Star,
  MessageCircle,
  ArrowRight,
  Calendar,
  MapPin,
  CreditCard
} from 'lucide-react';

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRange, setDateRange] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewProduct, setReviewProduct] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, [statusFilter, dateRange]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      // In real app, fetch from API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock order data
      const mockOrders = [
        {
          id: 'ORD-2024-001',
          date: '2024-01-15',
          status: 'delivered',
          total: 1548.97,
          items: [
            {
              id: 1,
              name: 'iPhone 15 Pro Max 256GB',
              price: 1199,
              quantity: 1,
              image: '/images/iphone-15-pro.jpg',
              variant: 'Natural Titanium'
            },
            {
              id: 2,
              name: 'AirPods Pro 2nd Gen',
              price: 249,
              quantity: 2,
              image: '/images/airpods-pro.jpg'
            }
          ],
          shipping: {
            method: 'Express Shipping',
            cost: 15.99,
            estimatedDelivery: '2024-01-18',
            actualDelivery: '2024-01-17',
            address: '123 Main St, New York, NY 10001'
          },
          tracking: {
            number: 'TRK123456789',
            carrier: 'FedEx',
            status: 'delivered',
            updates: [
              { date: '2024-01-17 14:30', status: 'Delivered', location: 'New York, NY' },
              { date: '2024-01-17 09:15', status: 'Out for delivery', location: 'New York, NY' },
              { date: '2024-01-16 18:22', status: 'In transit', location: 'Newark, NJ' },
              { date: '2024-01-15 20:45', status: 'Shipped', location: 'Warehouse' }
            ]
          },
          payment: {
            method: 'Credit Card',
            lastFour: '4242'
          }
        },
        {
          id: 'ORD-2024-002',
          date: '2024-01-10',
          status: 'processing',
          total: 849.99,
          items: [
            {
              id: 3,
              name: 'Sony WH-1000XM5 Headphones',
              price: 399,
              quantity: 1,
              image: '/images/sony-headphones.jpg'
            },
            {
              id: 4,
              name: 'iPad Pro 12.9" M2',
              price: 450.99,
              quantity: 1,
              image: '/images/ipad-pro.jpg'
            }
          ],
          shipping: {
            method: 'Standard Shipping',
            cost: 0,
            estimatedDelivery: '2024-01-18',
            address: '123 Main St, New York, NY 10001'
          },
          tracking: {
            number: 'TRK987654321',
            carrier: 'UPS',
            status: 'processing',
            updates: [
              { date: '2024-01-11 10:30', status: 'Processing', location: 'Warehouse' },
              { date: '2024-01-10 15:22', status: 'Order confirmed', location: 'Warehouse' }
            ]
          },
          payment: {
            method: 'PayPal',
            lastFour: null
          }
        },
        {
          id: 'ORD-2024-003',
          date: '2024-01-05',
          status: 'cancelled',
          total: 299.99,
          items: [
            {
              id: 5,
              name: 'Apple Watch Series 9',
              price: 299.99,
              quantity: 1,
              image: '/images/apple-watch.jpg'
            }
          ],
          cancellationReason: 'Requested by customer',
          refundAmount: 299.99,
          refundStatus: 'processed'
        }
      ];
      
      setOrders(mockOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusConfig = (status) => {
    const configs = {
      processing: { 
        variant: 'warning', 
        icon: Clock, 
        label: 'Processing',
        color: 'text-orange-600'
      },
      shipped: { 
        variant: 'info', 
        icon: Truck, 
        label: 'Shipped',
        color: 'text-blue-600'
      },
      delivered: { 
        variant: 'success', 
        icon: CheckCircle, 
        label: 'Delivered',
        color: 'text-green-600'
      },
      cancelled: { 
        variant: 'danger', 
        icon: AlertCircle, 
        label: 'Cancelled',
        color: 'text-red-600'
      }
    };
    return configs[status] || configs.processing;
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.items.some(item => 
                           item.name.toLowerCase().includes(searchTerm.toLowerCase())
                         );
    
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    
    const matchesDate = dateRange === 'all' || (() => {
      const orderDate = new Date(order.date);
      const now = new Date();
      const diffDays = Math.floor((now - orderDate) / (1000 * 60 * 60 * 24));
      
      switch (dateRange) {
        case '30': return diffDays <= 30;
        case '90': return diffDays <= 90;
        case '365': return diffDays <= 365;
        default: return true;
      }
    })();
    
    return matchesSearch && matchesStatus && matchesDate;
  });

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowOrderDetails(true);
  };

  const handleReorderItems = (order) => {
    console.log('Reordering items:', order.items);
    // Add items to cart logic
  };

  const handleWriteReview = (product) => {
    setReviewProduct(product);
    setShowReviewModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <Helmet>
        <title>Order History - Elecxo</title>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order History</h1>
          <p className="text-gray-600">Track and manage your orders</p>
        </div>

        {/* Filters and Search */}
        <Card className="p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search orders or products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Statuses</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>

            {/* Date Range Filter */}
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Time</option>
              <option value="30">Last 30 days</option>
              <option value="90">Last 90 days</option>
              <option value="365">Last year</option>
            </select>
          </div>
        </Card>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <Card className="p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders found</h3>
            <p className="text-gray-600 mb-6">
              {orders.length === 0 
                ? "You haven't placed any orders yet." 
                : "No orders match your current filters."
              }
            </p>
            <Link to="/products">
              <Button>Start Shopping</Button>
            </Link>
          </Card>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map(order => {
              const statusConfig = getStatusConfig(order.status);
              const StatusIcon = statusConfig.icon;
              
              return (
                <Card key={order.id} className="overflow-hidden">
                  {/* Order Header */}
                  <div className="p-6 border-b bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div>
                          <h3 className="font-semibold text-gray-900">Order {order.id}</h3>
                          <p className="text-sm text-gray-600">
                            Placed on {new Date(order.date).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge variant={statusConfig.variant} className="flex items-center gap-1">
                          <StatusIcon className="w-3 h-3" />
                          {statusConfig.label}
                        </Badge>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-900">
                          ${order.total.toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-600">
                          {order.items.length} item{order.items.length > 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                      {/* Items */}
                      <div className="lg:col-span-3">
                        <div className="space-y-4">
                          {order.items.map(item => (
                            <div key={item.id} className="flex items-center gap-4">
                              <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              
                              <div className="flex-1">
                                <h4 className="font-medium text-gray-900">{item.name}</h4>
                                {item.variant && (
                                  <p className="text-sm text-gray-600">{item.variant}</p>
                                )}
                                <div className="flex items-center gap-4 mt-1">
                                  <span className="text-sm text-gray-600">
                                    Qty: {item.quantity}
                                  </span>
                                  <span className="font-medium">
                                    ${(item.price * item.quantity).toFixed(2)}
                                  </span>
                                </div>
                              </div>

                              {/* Item Actions */}
                              {order.status === 'delivered' && (
                                <div className="flex gap-2">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleWriteReview(item)}
                                    className="flex items-center gap-1"
                                  >
                                    <Star className="w-3 h-3" />
                                    Review
                                  </Button>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Order Actions */}
                      <div className="lg:col-span-1">
                        <div className="space-y-3">
                          <Button
                            variant="outline"
                            fullWidth
                            onClick={() => handleViewOrder(order)}
                            className="flex items-center justify-center gap-2"
                          >
                            <Eye className="w-4 h-4" />
                            View Details
                          </Button>
                          
                          {order.tracking && (
                            <Button
                              variant="outline"
                              fullWidth
                              className="flex items-center justify-center gap-2"
                            >
                              <Truck className="w-4 h-4" />
                              Track Package
                            </Button>
                          )}
                          
                          {order.status === 'delivered' && (
                            <Button
                              variant="outline"
                              fullWidth
                              onClick={() => handleReorderItems(order)}
                              className="flex items-center justify-center gap-2"
                            >
                              <RefreshCw className="w-4 h-4" />
                              Reorder
                            </Button>
                          )}

                          <Button
                            variant="outline"
                            fullWidth
                            className="flex items-center justify-center gap-2"
                          >
                            <Download className="w-4 h-4" />
                            Download Invoice
                          </Button>
                        </div>
                        
                        {/* Quick Tracking Info */}
                        {order.tracking && order.status !== 'cancelled' && (
                          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <Truck className="w-4 h-4 text-gray-600" />
                              <span className="text-sm font-medium">
                                {order.tracking.carrier}
                              </span>
                            </div>
                            <p className="text-xs text-gray-600">
                              {order.tracking.number}
                            </p>
                            {order.tracking.updates && order.tracking.updates[0] && (
                              <p className="text-xs text-gray-900 mt-1">
                                {order.tracking.updates[0].status}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      <Modal
        isOpen={showOrderDetails}
        onClose={() => setShowOrderDetails(false)}
        title={`Order ${selectedOrder?.id}`}
        size="xl"
      >
        {selectedOrder && (
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Order Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Order Date:</span>
                    <span>{new Date(selectedOrder.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <Badge variant={getStatusConfig(selectedOrder.status).variant}>
                      {getStatusConfig(selectedOrder.status).label}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Payment Method:</span>
                    <span>
                      {selectedOrder.payment.method}
                      {selectedOrder.payment.lastFour && ` •••• ${selectedOrder.payment.lastFour}`}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Shipping Information</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Method:</span>
                    <span>{selectedOrder.shipping.method}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cost:</span>
                    <span>${selectedOrder.shipping.cost?.toFixed(2) || 'Free'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Address:</span>
                    <span className="text-right">{selectedOrder.shipping.address}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tracking Information */}
            {selectedOrder.tracking && (
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Tracking Information</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-medium">
                      {selectedOrder.tracking.carrier} - {selectedOrder.tracking.number}
                    </span>
                    <Badge variant={getStatusConfig(selectedOrder.tracking.status).variant}>
                      {getStatusConfig(selectedOrder.tracking.status).label}
                    </Badge>
                  </div>
                  
                  <div className="space-y-3">
                    {selectedOrder.tracking.updates?.map((update, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className={`w-3 h-3 rounded-full mt-1 ${
                          index === 0 ? 'bg-primary' : 'bg-gray-300'
                        }`} />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-sm">{update.status}</p>
                            <span className="text-xs text-gray-500">
                              {new Date(update.date).toLocaleString()}
                            </span>
                          </div>
                          <p className="text-xs text-gray-600">{update.location}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Order Total Breakdown */}
            <div className="border-t pt-4">
              <h4 className="font-semibold text-gray-900 mb-3">Order Total</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal:</span>
                  <span>${(selectedOrder.total - (selectedOrder.shipping?.cost || 0)).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Shipping:</span>
                  <span>${selectedOrder.shipping?.cost?.toFixed(2) || 'Free'}</span>
                </div>
                <div className="flex justify-between font-semibold border-t pt-2">
                  <span>Total:</span>
                  <span>${selectedOrder.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Review Modal */}
      <Modal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        title={`Review ${reviewProduct?.name}`}
      >
        {reviewProduct && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <img
                src={reviewProduct.image}
                alt={reviewProduct.name}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div>
                <h4 className="font-medium">{reviewProduct.name}</h4>
                {reviewProduct.variant && (
                  <p className="text-sm text-gray-600">{reviewProduct.variant}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rating
              </label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(star => (
                  <button key={star} className="text-2xl text-gray-300 hover:text-yellow-400">
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Write your review
              </label>
              <textarea
                rows={4}
                placeholder="Share your experience with this product..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div className="flex gap-2">
              <Button className="flex-1">Submit Review</Button>
              <Button variant="outline" onClick={() => setShowReviewModal(false)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OrderHistoryPage;