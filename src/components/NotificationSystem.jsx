import React, { useState, useEffect } from 'react';
import {
  BellIcon,
  CheckIcon,
  XMarkIcon,
  TrashIcon,
  CogIcon,
  ShoppingBagIcon,
  TruckIcon,
  TagIcon,
  HeartIcon,
  StarIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  GiftIcon,
  UserIcon
} from '@heroicons/react/24/outline';
import { BellIcon as BellSolidIcon } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';

const NotificationSystem = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showDropdown, setShowDropdown] = useState(false);
  const [filter, setFilter] = useState('all');
  const [settings, setSettings] = useState({
    orderUpdates: true,
    priceDrops: true,
    stockAlerts: true,
    promotions: true,
    wishlistUpdates: true,
    reviewReminders: true,
    newsletter: false,
    pushNotifications: true,
    emailNotifications: true,
    smsNotifications: false
  });

  const notificationTypes = {
    order: { icon: ShoppingBagIcon, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    shipping: { icon: TruckIcon, color: 'text-green-600', bgColor: 'bg-green-100' },
    price: { icon: TagIcon, color: 'text-orange-600', bgColor: 'bg-orange-100' },
    wishlist: { icon: HeartIcon, color: 'text-red-600', bgColor: 'bg-red-100' },
    review: { icon: StarIcon, color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
    promotion: { icon: GiftIcon, color: 'text-purple-600', bgColor: 'bg-purple-100' },
    account: { icon: UserIcon, color: 'text-gray-600', bgColor: 'bg-gray-100' },
    warning: { icon: ExclamationTriangleIcon, color: 'text-red-600', bgColor: 'bg-red-100' },
    info: { icon: InformationCircleIcon, color: 'text-blue-600', bgColor: 'bg-blue-100' }
  };

  const mockNotifications = [
    {
      id: 'notif_001',
      type: 'order',
      title: 'Order Confirmed',
      message: 'Your order #12345 has been confirmed and is being prepared.',
      timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      isRead: false,
      actionUrl: '/orders/12345',
      actionText: 'View Order'
    },
    {
      id: 'notif_002',
      type: 'shipping',
      title: 'Order Shipped',
      message: 'Your iPhone 15 Pro has been shipped and will arrive tomorrow.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      isRead: false,
      actionUrl: '/orders/12344/tracking',
      actionText: 'Track Package'
    },
    {
      id: 'notif_003',
      type: 'price',
      title: 'Price Drop Alert',
      message: 'MacBook Pro 16" is now $200 off! Limited time offer.',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      isRead: true,
      actionUrl: '/product/macbook-pro-16',
      actionText: 'Shop Now'
    },
    {
      id: 'notif_004',
      type: 'wishlist',
      title: 'Back in Stock',
      message: 'iPad Air 11" from your wishlist is now available.',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      isRead: false,
      actionUrl: '/wishlist',
      actionText: 'View Wishlist'
    },
    {
      id: 'notif_005',
      type: 'review',
      title: 'Review Reminder',
      message: 'How was your recent purchase? Share your experience.',
      timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      isRead: true,
      actionUrl: '/orders/12340/review',
      actionText: 'Write Review'
    },
    {
      id: 'notif_006',
      type: 'promotion',
      title: 'Exclusive Offer',
      message: 'Get 25% off on all Apple accessories this weekend!',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      isRead: false,
      actionUrl: '/category/accessories',
      actionText: 'Shop Accessories'
    },
    {
      id: 'notif_007',
      type: 'account',
      title: 'Security Alert',
      message: 'New login detected from a different device.',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      isRead: true,
      actionUrl: '/account/security',
      actionText: 'Review Activity'
    },
    {
      id: 'notif_008',
      type: 'shipping',
      title: 'Delivery Completed',
      message: 'Your order has been delivered successfully.',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      isRead: true,
      actionUrl: '/orders/12339',
      actionText: 'View Order'
    }
  ];

  useEffect(() => {
    setNotifications(mockNotifications);
    setUnreadCount(mockNotifications.filter(n => !n.isRead).length);
  }, []);

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return timestamp.toLocaleDateString();
  };

  const markAsRead = (notificationId) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === notificationId
          ? { ...notification, isRead: true }
          : notification
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, isRead: true }))
    );
    setUnreadCount(0);
    toast.success('All notifications marked as read');
  };

  const deleteNotification = (notificationId) => {
    setNotifications(prev =>
      prev.filter(notification => notification.id !== notificationId)
    );
    const notification = notifications.find(n => n.id === notificationId);
    if (notification && !notification.isRead) {
      setUnreadCount(prev => Math.max(0, prev - 1));
    }
    toast.success('Notification deleted');
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    setUnreadCount(0);
    toast.success('All notifications cleared');
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.isRead;
    return notification.type === filter;
  });

  const updateSettings = (setting, value) => {
    setSettings(prev => ({ ...prev, [setting]: value }));
    toast.success('Notification preferences updated');
  };

  const NotificationDropdown = () => (
    <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
          <div className="flex items-center space-x-2">
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Mark all read
              </button>
            )}
            <button
              onClick={() => setShowDropdown(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="px-4 py-2 border-b border-gray-200">
        <div className="flex space-x-4 text-sm">
          {[
            { key: 'all', label: 'All', count: notifications.length },
            { key: 'unread', label: 'Unread', count: unreadCount },
            { key: 'order', label: 'Orders', count: notifications.filter(n => n.type === 'order' || n.type === 'shipping').length }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`flex items-center space-x-1 px-2 py-1 rounded ${
                filter === tab.key
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span>{tab.label}</span>
              <span className="bg-gray-100 text-gray-700 text-xs px-1.5 py-0.5 rounded-full">
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Notifications List */}
      <div className="max-h-96 overflow-y-auto">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => {
            const typeConfig = notificationTypes[notification.type];
            const Icon = typeConfig.icon;

            return (
              <div
                key={notification.id}
                className={`px-4 py-3 border-b border-gray-100 hover:bg-gray-50 ${
                  !notification.isRead ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-full ${typeConfig.bgColor} flex-shrink-0`}>
                    <Icon className={`h-4 w-4 ${typeConfig.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className={`text-sm font-medium ${
                          !notification.isRead ? 'text-gray-900' : 'text-gray-700'
                        }`}>
                          {notification.title}
                        </h4>
                        <p className="text-sm text-gray-600 mt-1">
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-gray-500">
                            {formatTimestamp(notification.timestamp)}
                          </span>
                          {notification.actionUrl && (
                            <a
                              href={notification.actionUrl}
                              className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                              onClick={() => markAsRead(notification.id)}
                            >
                              {notification.actionText}
                            </a>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 ml-2">
                        {!notification.isRead && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="text-blue-600 hover:text-blue-700"
                            title="Mark as read"
                          >
                            <CheckIcon className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="text-gray-400 hover:text-red-600"
                          title="Delete notification"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="px-4 py-8 text-center">
            <BellIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600">No notifications</p>
          </div>
        )}
      </div>

      {/* Footer */}
      {notifications.length > 0 && (
        <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <a
              href="/notifications"
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              View all notifications
            </a>
            <button
              onClick={clearAllNotifications}
              className="text-sm text-red-600 hover:text-red-700"
            >
              Clear all
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const NotificationSettings = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-96 overflow-y-auto">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Notification Settings</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
          </div>

          <div className="px-6 py-4 space-y-6">
            {/* Notification Types */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Notification Types</h3>
              <div className="space-y-4">
                {[
                  { key: 'orderUpdates', label: 'Order Updates', description: 'Notifications about order status changes' },
                  { key: 'priceDrops', label: 'Price Drop Alerts', description: 'When items in your wishlist go on sale' },
                  { key: 'stockAlerts', label: 'Stock Notifications', description: 'When out-of-stock items become available' },
                  { key: 'promotions', label: 'Promotions & Offers', description: 'Special deals and promotional offers' },
                  { key: 'wishlistUpdates', label: 'Wishlist Updates', description: 'Changes to your wishlist items' },
                  { key: 'reviewReminders', label: 'Review Reminders', description: 'Reminders to review your purchases' },
                  { key: 'newsletter', label: 'Newsletter', description: 'Weekly newsletter with featured products' }
                ].map(setting => (
                  <div key={setting.key} className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">{setting.label}</h4>
                      <p className="text-sm text-gray-500">{setting.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings[setting.key]}
                        onChange={(e) => updateSettings(setting.key, e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Methods */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Delivery Methods</h3>
              <div className="space-y-4">
                {[
                  { key: 'pushNotifications', label: 'Push Notifications', description: 'Receive notifications in your browser' },
                  { key: 'emailNotifications', label: 'Email Notifications', description: 'Receive notifications via email' },
                  { key: 'smsNotifications', label: 'SMS Notifications', description: 'Receive notifications via text message' }
                ].map(setting => (
                  <div key={setting.key} className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">{setting.label}</h4>
                      <p className="text-sm text-gray-500">{setting.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings[setting.key]}
                        onChange={(e) => updateSettings(setting.key, e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex justify-end space-x-3">
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Notification Bell Icon */}
      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="relative p-2 text-gray-600 hover:text-gray-900 focus:outline-none"
        >
          {unreadCount > 0 ? (
            <BellSolidIcon className="h-6 w-6" />
          ) : (
            <BellIcon className="h-6 w-6" />
          )}
          
          {/* Unread Count Badge */}
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </button>

        {/* Dropdown */}
        {showDropdown && <NotificationDropdown />}
      </div>

      {/* Settings Button (can be placed in header or user menu) */}
      <NotificationSettings 
        isOpen={false} // This would be controlled by a separate state
        onClose={() => {}} 
      />
    </>
  );
};

// Notification Toast Component for real-time notifications
export const NotificationToast = ({ notification, onClose }) => {
  const typeConfig = notificationTypes[notification.type];
  const Icon = typeConfig.icon;

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-4 right-4 z-50 bg-white rounded-lg shadow-lg border border-gray-200 p-4 max-w-sm">
      <div className="flex items-start space-x-3">
        <div className={`p-2 rounded-full ${typeConfig.bgColor} flex-shrink-0`}>
          <Icon className={`h-4 w-4 ${typeConfig.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-gray-900">
            {notification.title}
          </h4>
          <p className="text-sm text-gray-600 mt-1">
            {notification.message}
          </p>
          {notification.actionUrl && (
            <a
              href={notification.actionUrl}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium mt-2 inline-block"
            >
              {notification.actionText}
            </a>
          )}
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 flex-shrink-0"
        >
          <XMarkIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default NotificationSystem;