import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Button, 
  Card, 
  Badge, 
  Input, 
  Avatar,
  Spinner 
} from '../../components/ui';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  CreditCard, 
  ShoppingBag, 
  Heart, 
  Settings, 
  Bell, 
  Shield, 
  Edit2, 
  Save, 
  X,
  Package,
  Star,
  Gift,
  TrendingUp,
  Calendar,
  Award
} from 'lucide-react';

const ProfilePage = () => {
  const navigate = useNavigate();
  
  // State management
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  
  // User data state
  const [userProfile, setUserProfile] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    dateJoined: '2024-01-15',
    loyaltyPoints: 2450,
    membershipTier: 'Gold'
  });
  
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: 'Home',
      isDefault: true,
      firstName: 'John',
      lastName: 'Doe',
      address: '123 Main Street',
      apartment: 'Apt 4B',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States'
    },
    {
      id: 2,
      type: 'Work',
      isDefault: false,
      firstName: 'John',
      lastName: 'Doe',
      address: '456 Business Ave',
      apartment: 'Suite 200',
      city: 'New York',
      state: 'NY',
      zipCode: '10002',
      country: 'United States'
    }
  ]);
  
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 1,
      type: 'visa',
      lastFour: '4242',
      expiryMonth: '12',
      expiryYear: '2027',
      isDefault: true,
      cardholderName: 'John Doe'
    },
    {
      id: 2,
      type: 'mastercard',
      lastFour: '8888',
      expiryMonth: '09',
      expiryYear: '2026',
      isDefault: false,
      cardholderName: 'John Doe'
    }
  ]);
  
  const [recentOrders, setRecentOrders] = useState([
    {
      id: 'ORD-001',
      date: '2024-01-10',
      status: 'delivered',
      total: 1299.99,
      items: 2,
      trackingNumber: 'TRK123456789'
    },
    {
      id: 'ORD-002',
      date: '2024-01-05',
      status: 'processing',
      total: 249.99,
      items: 1,
      trackingNumber: 'TRK987654321'
    }
  ]);
  
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    marketingEmails: true,
    orderUpdates: true,
    currency: 'USD',
    language: 'English'
  });

  // Tab configuration
  const tabs = [
    { id: 'overview', label: 'Overview', icon: User },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'payments', label: 'Payment Methods', icon: CreditCard },
    { id: 'preferences', label: 'Preferences', icon: Settings },
    { id: 'loyalty', label: 'Loyalty Program', icon: Award }
  ];

  const handleSaveProfile = async () => {
    setLoading(true);
    try {
      // In real app, save to API
      await new Promise(resolve => setTimeout(resolve, 1000));
      setEditingProfile(false);
    } catch (error) {
      console.error('Error saving profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAddress = (addressId) => {
    setAddresses(prev => prev.filter(addr => addr.id !== addressId));
  };

  const handleDeletePaymentMethod = (methodId) => {
    setPaymentMethods(prev => prev.filter(method => method.id !== methodId));
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Profile Summary */}
      <Card className="p-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <Avatar 
              size="xl"
              src="/avatars/user.jpg" 
              alt={`${userProfile.firstName} ${userProfile.lastName}`}
              fallback={`${userProfile.firstName[0]}${userProfile.lastName[0]}`}
            />
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {userProfile.firstName} {userProfile.lastName}
              </h2>
              <p className="text-gray-600">{userProfile.email}</p>
              <div className="flex items-center gap-4 mt-2">
                <Badge variant="primary">{userProfile.membershipTier} Member</Badge>
                <span className="text-sm text-gray-500">
                  Member since {new Date(userProfile.dateJoined).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
          <Button 
            variant="outline" 
            onClick={() => setEditingProfile(true)}
            className="flex items-center gap-2"
          >
            <Edit2 className="w-4 h-4" />
            Edit Profile
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-primary-50 rounded-lg">
            <Package className="w-8 h-8 text-primary mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{recentOrders.length}</p>
            <p className="text-sm text-gray-600">Total Orders</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <Gift className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{userProfile.loyaltyPoints}</p>
            <p className="text-sm text-gray-600">Loyalty Points</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <Heart className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">12</p>
            <p className="text-sm text-gray-600">Wishlist Items</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <Star className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">4.8</p>
            <p className="text-sm text-gray-600">Avg. Rating</p>
          </div>
        </div>
      </Card>

      {/* Recent Orders */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
          <Link to="/orders">
            <Button variant="outline" size="sm">View All</Button>
          </Link>
        </div>
        <div className="space-y-3">
          {recentOrders.slice(0, 3).map(order => (
            <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <Package className="w-10 h-10 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">Order {order.id}</p>
                  <p className="text-sm text-gray-600">{order.items} items • {new Date(order.date).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">${order.total}</p>
                <Badge 
                  variant={order.status === 'delivered' ? 'success' : 'warning'}
                  className="capitalize"
                >
                  {order.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link to="/orders" className="block">
            <div className="text-center p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <Package className="w-8 h-8 text-gray-600 mx-auto mb-2" />
              <p className="text-sm font-medium">Track Orders</p>
            </div>
          </Link>
          <Link to="/wishlist" className="block">
            <div className="text-center p-4 border rounded-lg hover:bg-gray-50 transition-colors">
              <Heart className="w-8 h-8 text-gray-600 mx-auto mb-2" />
              <p className="text-sm font-medium">View Wishlist</p>
            </div>
          </Link>
          <button
            onClick={() => setActiveTab('addresses')}
            className="text-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <MapPin className="w-8 h-8 text-gray-600 mx-auto mb-2" />
            <p className="text-sm font-medium">Manage Addresses</p>
          </button>
          <button
            onClick={() => setActiveTab('payments')}
            className="text-center p-4 border rounded-lg hover:bg-gray-50 transition-colors"
          >
            <CreditCard className="w-8 h-8 text-gray-600 mx-auto mb-2" />
            <p className="text-sm font-medium">Payment Methods</p>
          </button>
        </div>
      </Card>
    </div>
  );

  const renderOrders = () => (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Order History</h3>
      <div className="space-y-4">
        {recentOrders.map(order => (
          <div key={order.id} className="border rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div>
                  <h4 className="font-semibold text-gray-900">Order {order.id}</h4>
                  <p className="text-sm text-gray-600">
                    Placed on {new Date(order.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-gray-900">${order.total}</p>
                <Badge 
                  variant={order.status === 'delivered' ? 'success' : 'warning'}
                  className="capitalize"
                >
                  {order.status}
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>{order.items} items</span>
                <span>•</span>
                <span>Tracking: {order.trackingNumber}</span>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">Track Package</Button>
                <Button variant="outline" size="sm">View Details</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );

  const renderAddresses = () => (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Saved Addresses</h3>
        <Button className="flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          Add New Address
        </Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map(address => (
          <div key={address.id} className="border rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <h4 className="font-medium text-gray-900">{address.type}</h4>
                {address.isDefault && (
                  <Badge variant="primary" size="sm">Default</Badge>
                )}
              </div>
              <div className="flex gap-1">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setEditingAddress(address.id)}
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleDeleteAddress(address.id)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <div className="text-sm text-gray-600">
              <p>{address.firstName} {address.lastName}</p>
              <p>{address.address}</p>
              {address.apartment && <p>{address.apartment}</p>}
              <p>{address.city}, {address.state} {address.zipCode}</p>
              <p>{address.country}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );

  const renderPaymentMethods = () => (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Payment Methods</h3>
        <Button className="flex items-center gap-2">
          <CreditCard className="w-4 h-4" />
          Add New Card
        </Button>
      </div>
      
      <div className="space-y-4">
        {paymentMethods.map(method => (
          <div key={method.id} className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-8 bg-gray-100 rounded flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">
                  •••• •••• •••• {method.lastFour}
                </p>
                <p className="text-sm text-gray-600">
                  Expires {method.expiryMonth}/{method.expiryYear} • {method.cardholderName}
                </p>
              </div>
              {method.isDefault && (
                <Badge variant="primary" size="sm">Default</Badge>
              )}
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Edit</Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleDeletePaymentMethod(method.id)}
              >
                Remove
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );

  const renderPreferences = () => (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Notification Preferences</h3>
        
        <div className="space-y-4">
          {Object.entries(preferences).slice(0, 4).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                </p>
                <p className="text-sm text-gray-600">
                  {key === 'emailNotifications' && 'Receive order updates and promotional emails'}
                  {key === 'smsNotifications' && 'Get SMS updates for important order information'}
                  {key === 'marketingEmails' && 'Receive promotional offers and new product updates'}
                  {key === 'orderUpdates' && 'Get notified when your order status changes'}
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={value}
                  onChange={(e) => setPreferences(prev => ({ ...prev, [key]: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Regional Settings</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Currency
            </label>
            <select 
              value={preferences.currency}
              onChange={(e) => setPreferences(prev => ({ ...prev, currency: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="CAD">CAD - Canadian Dollar</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Language
            </label>
            <select 
              value={preferences.language}
              onChange={(e) => setPreferences(prev => ({ ...prev, language: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="English">English</option>
              <option value="Spanish">Español</option>
              <option value="French">Français</option>
              <option value="German">Deutsch</option>
            </select>
          </div>
        </div>
        
        <div className="mt-6">
          <Button>Save Preferences</Button>
        </div>
      </Card>
    </div>
  );

  const renderLoyalty = () => (
    <div className="space-y-6">
      <Card className="p-6 bg-gradient-to-r from-primary-50 to-primary-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              {userProfile.membershipTier} Member
            </h3>
            <p className="text-gray-600">You have {userProfile.loyaltyPoints} points</p>
          </div>
          <Award className="w-16 h-16 text-primary" />
        </div>
        
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress to Platinum</span>
            <span>{userProfile.loyaltyPoints}/5000 points</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full" 
              style={{ width: `${(userProfile.loyaltyPoints / 5000) * 100}%` }}
            ></div>
          </div>
        </div>
        
        <p className="text-sm text-gray-600">
          Earn {5000 - userProfile.loyaltyPoints} more points to reach Platinum status and unlock exclusive benefits!
        </p>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Available Rewards</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">$10 Off Next Order</p>
                <p className="text-sm text-gray-600">500 points</p>
              </div>
              <Button size="sm">Redeem</Button>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">Free Shipping</p>
                <p className="text-sm text-gray-600">200 points</p>
              </div>
              <Button size="sm">Redeem</Button>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-medium">$25 Off Next Order</p>
                <p className="text-sm text-gray-600">1000 points</p>
              </div>
              <Button size="sm">Redeem</Button>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">How to Earn Points</h4>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span>Make a purchase</span>
              <span className="font-medium">1 point per $1</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Write a product review</span>
              <span className="font-medium">50 points</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Refer a friend</span>
              <span className="font-medium">100 points</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Birthday bonus</span>
              <span className="font-medium">200 points</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <Helmet>
        <title>My Account - Elecxo</title>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Account</h1>
          <p className="text-gray-600 mt-2">Manage your profile, orders, and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card className="p-4">
              <nav className="space-y-2">
                {tabs.map(tab => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg text-left transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'orders' && renderOrders()}
            {activeTab === 'addresses' && renderAddresses()}
            {activeTab === 'payments' && renderPaymentMethods()}
            {activeTab === 'preferences' && renderPreferences()}
            {activeTab === 'loyalty' && renderLoyalty()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;