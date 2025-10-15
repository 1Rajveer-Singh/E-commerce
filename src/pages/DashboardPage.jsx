import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../lib/utils';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const DashboardPage = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
    totalUsers: 0,
    recentOrders: [],
    topProducts: [],
    cartItems: 0,
    wishlistItems: 0
  });

  useEffect(() => {
    // Load dashboard data from localStorage and generate demo stats
    const loadDashboardData = () => {
      const cart = JSON.parse(localStorage.getItem('elecxo_cart') || '[]');
      const wishlist = JSON.parse(localStorage.getItem('elecxo_wishlist') || '[]');
      const user = JSON.parse(localStorage.getItem('elecxo_user') || 'null');

      // Demo stats
      const demoStats = {
        totalOrders: 1247,
        totalRevenue: 892456.78,
        totalProducts: 2834,
        totalUsers: 15678,
        cartItems: cart.length,
        wishlistItems: wishlist.length,
        recentOrders: [
          {
            id: '#ORD-2024-001',
            customer: 'John Doe',
            amount: 299.99,
            status: 'completed',
            date: '2024-10-14'
          },
          {
            id: '#ORD-2024-002',
            customer: 'Sarah Smith',
            amount: 149.99,
            status: 'processing',
            date: '2024-10-14'
          },
          {
            id: '#ORD-2024-003',
            customer: 'Mike Johnson',
            amount: 1199.99,
            status: 'shipped',
            date: '2024-10-13'
          }
        ],
        topProducts: [
          {
            id: '1',
            name: 'Premium Wireless Headphones',
            sales: 234,
            revenue: 69966.00
          },
          {
            id: '2',
            name: 'Gaming Mechanical Keyboard',
            sales: 189,
            revenue: 28351.11
          },
          {
            id: '3',
            name: 'Smartphone Pro Max',
            sales: 156,
            revenue: 187198.44
          }
        ]
      };

      setStats(demoStats);
    };

    loadDashboardData();
  }, []);

  const features = [
    {
      title: '🔍 Advanced Product Search',
      description: 'Comprehensive search with filters, sorting, and pagination',
      link: '/shop',
      status: 'Active'
    },
    {
      title: '🛒 Shopping Cart System',
      description: 'Full cart management with coupons and calculations',
      link: '/cart',
      status: 'Active'
    },
    {
      title: '🔐 User Authentication',
      description: 'Login and signup with validation and demo accounts',
      link: '/login',
      status: 'Active'
    },
    {
      title: '❤️ Wishlist Management',
      description: 'Save favorite products with localStorage persistence',
      link: '/wishlist',
      status: 'Active'
    },
    {
      title: '📱 PWA Features',
      description: 'Progressive Web App with offline capabilities',
      link: '/',
      status: 'Active'
    },
    {
      title: '📊 System Monitoring',
      description: 'Real-time health checks and status monitoring',
      link: '/',
      status: 'Active'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Dashboard - Elecxo Admin</title>
        <meta name="description" content="Comprehensive dashboard showcasing all e-commerce features and system status." />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <div className="container-custom py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
            <p className="text-gray-600">Complete overview of your e-commerce application</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <Card.Content className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Orders</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.totalOrders.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    📦
                  </div>
                </div>
                <div className="mt-2">
                  <Badge variant="success">+12.5% from last month</Badge>
                </div>
              </Card.Content>
            </Card>

            <Card>
              <Card.Content className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                    <p className="text-3xl font-bold text-gray-900">{formatCurrency(stats.totalRevenue)}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    💰
                  </div>
                </div>
                <div className="mt-2">
                  <Badge variant="success">+8.2% from last month</Badge>
                </div>
              </Card.Content>
            </Card>

            <Card>
              <Card.Content className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Products</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.totalProducts.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    📱
                  </div>
                </div>
                <div className="mt-2">
                  <Badge variant="success">+156 new items</Badge>
                </div>
              </Card.Content>
            </Card>

            <Card>
              <Card.Content className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Active Users</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    👥
                  </div>
                </div>
                <div className="mt-2">
                  <Badge variant="success">+23.1% growth</Badge>
                </div>
              </Card.Content>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Recent Orders */}
            <Card>
              <Card.Header>
                <h3 className="text-lg font-semibold">Recent Orders</h3>
              </Card.Header>
              <Card.Content>
                <div className="space-y-4">
                  {stats.recentOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-semibold text-gray-900">{order.id}</p>
                        <p className="text-sm text-gray-600">{order.customer}</p>
                        <p className="text-xs text-gray-500">{order.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">{formatCurrency(order.amount)}</p>
                        <Badge 
                          variant={
                            order.status === 'completed' ? 'success' : 
                            order.status === 'processing' ? 'warning' : 'secondary'
                          }
                        >
                          {order.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </Card.Content>
            </Card>

            {/* Top Products */}
            <Card>
              <Card.Header>
                <h3 className="text-lg font-semibold">Top Selling Products</h3>
              </Card.Header>
              <Card.Content>
                <div className="space-y-4">
                  {stats.topProducts.map((product, index) => (
                    <div key={product.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center text-sm font-bold">
                          {index + 1}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{product.name}</p>
                          <p className="text-sm text-gray-600">{product.sales} units sold</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">{formatCurrency(product.revenue)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card.Content>
            </Card>
          </div>

          {/* Feature Showcase */}
          <Card className="mb-8">
            <Card.Header>
              <h3 className="text-lg font-semibold">Feature Overview</h3>
              <p className="text-gray-600">Complete e-commerce platform capabilities</p>
            </Card.Header>
            <Card.Content>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-semibold text-gray-900">{feature.title}</h4>
                      <Badge variant="success">{feature.status}</Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{feature.description}</p>
                    <Link to={feature.link}>
                      <Button variant="outline" size="sm" className="w-full">
                        Test Feature
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            </Card.Content>
          </Card>

          {/* Quick Actions */}
          <Card>
            <Card.Header>
              <h3 className="text-lg font-semibold">Quick Actions</h3>
              <p className="text-gray-600">Test and explore application features</p>
            </Card.Header>
            <Card.Content>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <Link to="/shop">
                  <Button variant="primary" className="w-full">
                    🛍️ Browse Products
                  </Button>
                </Link>
                <Link to="/cart">
                  <Button variant="secondary" className="w-full">
                    🛒 View Cart ({stats.cartItems})
                  </Button>
                </Link>
                <Link to="/wishlist">
                  <Button variant="outline" className="w-full">
                    ❤️ Wishlist ({stats.wishlistItems})
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="ghost" className="w-full">
                    🔐 Login / Signup
                  </Button>
                </Link>
              </div>
            </Card.Content>
          </Card>

          {/* Application Status */}
          <div className="mt-8 p-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg text-white">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">🎉 Application Status: READY</h2>
              <p className="text-indigo-100 mb-4">
                Your e-commerce platform is fully functional with all features active!
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  <span>Frontend Active</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  <span>PWA Ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  <span>Mobile Optimized</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                  <span>Demo Mode</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;