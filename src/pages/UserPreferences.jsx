import React, { useState, useEffect } from 'react';
import {
  BellIcon,
  EnvelopeIcon,
  DevicePhoneMobileIcon,
  EyeIcon,
  ShoppingBagIcon,
  HeartIcon,
  StarIcon,
  CogIcon,
  MoonIcon,
  SunIcon,
  GlobeAltIcon,
  CurrencyDollarIcon,
  ShieldCheckIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';
import { Switch } from '@headlessui/react';
import toast from 'react-hot-toast';

const UserPreferences = () => {
  const [loading, setLoading] = useState(true);
  const [preferences, setPreferences] = useState({
    notifications: {
      email: {
        orderUpdates: true,
        promotions: true,
        newsletter: true,
        priceDrops: false,
        backInStock: true,
        reviews: true,
        security: true
      },
      push: {
        orderUpdates: true,
        promotions: false,
        priceDrops: true,
        backInStock: true,
        reviews: false
      },
      sms: {
        orderUpdates: false,
        promotions: false,
        security: true
      }
    },
    privacy: {
      profileVisibility: 'private', // private, friends, public
      showPurchaseHistory: false,
      showWishlist: false,
      allowRecommendations: true,
      dataCollection: true,
      thirdPartySharing: false
    },
    display: {
      theme: 'light', // light, dark, system
      language: 'en',
      currency: 'USD',
      timezone: 'America/New_York',
      itemsPerPage: 20,
      defaultView: 'grid' // grid, list
    },
    shopping: {
      saveForLater: true,
      autoApplyCoupons: true,
      enableWishlistSharing: false,
      showPriceHistory: true,
      enableComparisons: true,
      autoReorder: false,
      guestCheckout: false
    }
  });

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'pt', name: 'Português', flag: '🇧🇷' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'zh', name: '中文', flag: '🇨🇳' }
  ];

  const currencies = [
    { code: 'USD', name: 'US Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'British Pound', symbol: '£' },
    { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
    { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
    { code: 'JPY', name: 'Japanese Yen', symbol: '¥' }
  ];

  const timezones = [
    'America/New_York',
    'America/Chicago',
    'America/Denver',
    'America/Los_Angeles',
    'Europe/London',
    'Europe/Paris',
    'Europe/Berlin',
    'Asia/Tokyo',
    'Asia/Seoul',
    'Asia/Shanghai',
    'Australia/Sydney'
  ];

  useEffect(() => {
    fetchPreferences();
  }, []);

  const fetchPreferences = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Preferences are already set in the initial state
    } catch (error) {
      toast.error('Failed to load preferences');
    } finally {
      setLoading(false);
    }
  };

  const updatePreference = (category, subcategory, key, value) => {
    setPreferences(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        ...(subcategory 
          ? { [subcategory]: { ...prev[category][subcategory], [key]: value } }
          : { [key]: value }
        )
      }
    }));
  };

  const savePreferences = async () => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Preferences saved successfully');
    } catch (error) {
      toast.error('Failed to save preferences');
    }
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

  const PreferenceSwitch = ({ enabled, onChange, label, description }) => (
    <div className="flex items-center justify-between py-3">
      <div className="flex-1">
        <h4 className="text-sm font-medium text-gray-900">{label}</h4>
        {description && (
          <p className="text-sm text-gray-500">{description}</p>
        )}
      </div>
      <Switch
        checked={enabled}
        onChange={onChange}
        className={`${
          enabled ? 'bg-blue-600' : 'bg-gray-200'
        } relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2`}
      >
        <span
          className={`${
            enabled ? 'translate-x-6' : 'translate-x-1'
          } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
        />
      </Switch>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Preferences</h1>
            <p className="text-gray-600 mt-1">
              Customize your account settings and preferences
            </p>
          </div>
          <button
            onClick={savePreferences}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
          >
            Save Changes
          </button>
        </div>

        <div className="space-y-8">
          {/* Notification Preferences */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <BellIcon className="h-6 w-6 text-gray-400" />
                <h2 className="text-xl font-semibold text-gray-900">Notifications</h2>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Choose how you want to receive updates and communications
              </p>
            </div>

            <div className="p-6 space-y-8">
              {/* Email Notifications */}
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900">Email Notifications</h3>
                </div>
                <div className="space-y-2 border border-gray-200 rounded-md p-4">
                  <PreferenceSwitch
                    enabled={preferences.notifications.email.orderUpdates}
                    onChange={(value) => updatePreference('notifications', 'email', 'orderUpdates', value)}
                    label="Order Updates"
                    description="Get notified about your order status changes"
                  />
                  <PreferenceSwitch
                    enabled={preferences.notifications.email.promotions}
                    onChange={(value) => updatePreference('notifications', 'email', 'promotions', value)}
                    label="Promotions & Deals"
                    description="Receive emails about sales and special offers"
                  />
                  <PreferenceSwitch
                    enabled={preferences.notifications.email.newsletter}
                    onChange={(value) => updatePreference('notifications', 'email', 'newsletter', value)}
                    label="Newsletter"
                    description="Monthly newsletter with product updates and news"
                  />
                  <PreferenceSwitch
                    enabled={preferences.notifications.email.priceDrops}
                    onChange={(value) => updatePreference('notifications', 'email', 'priceDrops', value)}
                    label="Price Drop Alerts"
                    description="Get notified when items in your wishlist go on sale"
                  />
                  <PreferenceSwitch
                    enabled={preferences.notifications.email.backInStock}
                    onChange={(value) => updatePreference('notifications', 'email', 'backInStock', value)}
                    label="Back in Stock"
                    description="Notify when out-of-stock items become available"
                  />
                  <PreferenceSwitch
                    enabled={preferences.notifications.email.reviews}
                    onChange={(value) => updatePreference('notifications', 'email', 'reviews', value)}
                    label="Review Requests"
                    description="Invitations to review your purchased products"
                  />
                  <PreferenceSwitch
                    enabled={preferences.notifications.email.security}
                    onChange={(value) => updatePreference('notifications', 'email', 'security', value)}
                    label="Security Alerts"
                    description="Important security notifications (always recommended)"
                  />
                </div>
              </div>

              {/* Push Notifications */}
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <DevicePhoneMobileIcon className="h-5 w-5 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900">Push Notifications</h3>
                </div>
                <div className="space-y-2 border border-gray-200 rounded-md p-4">
                  <PreferenceSwitch
                    enabled={preferences.notifications.push.orderUpdates}
                    onChange={(value) => updatePreference('notifications', 'push', 'orderUpdates', value)}
                    label="Order Updates"
                    description="Push notifications for order status changes"
                  />
                  <PreferenceSwitch
                    enabled={preferences.notifications.push.promotions}
                    onChange={(value) => updatePreference('notifications', 'push', 'promotions', value)}
                    label="Promotions & Deals"
                    description="Push notifications for limited-time offers"
                  />
                  <PreferenceSwitch
                    enabled={preferences.notifications.push.priceDrops}
                    onChange={(value) => updatePreference('notifications', 'push', 'priceDrops', value)}
                    label="Price Drop Alerts"
                    description="Instant notifications for price drops"
                  />
                  <PreferenceSwitch
                    enabled={preferences.notifications.push.backInStock}
                    onChange={(value) => updatePreference('notifications', 'push', 'backInStock', value)}
                    label="Back in Stock"
                    description="Immediate notifications when items are restocked"
                  />
                </div>
              </div>

              {/* SMS Notifications */}
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <DevicePhoneMobileIcon className="h-5 w-5 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900">SMS Notifications</h3>
                </div>
                <div className="space-y-2 border border-gray-200 rounded-md p-4">
                  <PreferenceSwitch
                    enabled={preferences.notifications.sms.orderUpdates}
                    onChange={(value) => updatePreference('notifications', 'sms', 'orderUpdates', value)}
                    label="Order Updates"
                    description="SMS updates for important order milestones"
                  />
                  <PreferenceSwitch
                    enabled={preferences.notifications.sms.security}
                    onChange={(value) => updatePreference('notifications', 'sms', 'security', value)}
                    label="Security Alerts"
                    description="Critical security notifications via SMS"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <ShieldCheckIcon className="h-6 w-6 text-gray-400" />
                <h2 className="text-xl font-semibold text-gray-900">Privacy & Data</h2>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Control your privacy settings and data sharing preferences
              </p>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Profile Visibility
                </label>
                <select
                  value={preferences.privacy.profileVisibility}
                  onChange={(e) => updatePreference('privacy', null, 'profileVisibility', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="private">Private (Only you can see your profile)</option>
                  <option value="friends">Friends (Only your friends can see your profile)</option>
                  <option value="public">Public (Anyone can see your profile)</option>
                </select>
              </div>

              <PreferenceSwitch
                enabled={preferences.privacy.showPurchaseHistory}
                onChange={(value) => updatePreference('privacy', null, 'showPurchaseHistory', value)}
                label="Show Purchase History"
                description="Allow others to see your purchase history on your profile"
              />

              <PreferenceSwitch
                enabled={preferences.privacy.showWishlist}
                onChange={(value) => updatePreference('privacy', null, 'showWishlist', value)}
                label="Show Wishlist"
                description="Make your wishlist visible to others"
              />

              <PreferenceSwitch
                enabled={preferences.privacy.allowRecommendations}
                onChange={(value) => updatePreference('privacy', null, 'allowRecommendations', value)}
                label="Personalized Recommendations"
                description="Use your browsing and purchase history to show relevant products"
              />

              <PreferenceSwitch
                enabled={preferences.privacy.dataCollection}
                onChange={(value) => updatePreference('privacy', null, 'dataCollection', value)}
                label="Analytics & Performance Data"
                description="Help us improve by sharing anonymous usage data"
              />

              <PreferenceSwitch
                enabled={preferences.privacy.thirdPartySharing}
                onChange={(value) => updatePreference('privacy', null, 'thirdPartySharing', value)}
                label="Third-Party Data Sharing"
                description="Allow sharing data with trusted partners for better service"
              />
            </div>
          </div>

          {/* Display Preferences */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <EyeIcon className="h-6 w-6 text-gray-400" />
                <h2 className="text-xl font-semibold text-gray-900">Display & Localization</h2>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Customize how the interface looks and behaves
              </p>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center space-x-2">
                      {preferences.display.theme === 'light' ? (
                        <SunIcon className="h-4 w-4" />
                      ) : (
                        <MoonIcon className="h-4 w-4" />
                      )}
                      <span>Theme</span>
                    </div>
                  </label>
                  <select
                    value={preferences.display.theme}
                    onChange={(e) => updatePreference('display', null, 'theme', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="system">System (Auto)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center space-x-2">
                      <GlobeAltIcon className="h-4 w-4" />
                      <span>Language</span>
                    </div>
                  </label>
                  <select
                    value={preferences.display.language}
                    onChange={(e) => updatePreference('display', null, 'language', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {languages.map(lang => (
                      <option key={lang.code} value={lang.code}>
                        {lang.flag} {lang.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center space-x-2">
                      <CurrencyDollarIcon className="h-4 w-4" />
                      <span>Currency</span>
                    </div>
                  </label>
                  <select
                    value={preferences.display.currency}
                    onChange={(e) => updatePreference('display', null, 'currency', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {currencies.map(currency => (
                      <option key={currency.code} value={currency.code}>
                        {currency.symbol} {currency.name} ({currency.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Timezone
                  </label>
                  <select
                    value={preferences.display.timezone}
                    onChange={(e) => updatePreference('display', null, 'timezone', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {timezones.map(tz => (
                      <option key={tz} value={tz}>
                        {tz.replace('_', ' ')}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Items Per Page
                  </label>
                  <select
                    value={preferences.display.itemsPerPage}
                    onChange={(e) => updatePreference('display', null, 'itemsPerPage', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value={10}>10 items</option>
                    <option value={20}>20 items</option>
                    <option value={50}>50 items</option>
                    <option value={100}>100 items</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Default Product View
                  </label>
                  <select
                    value={preferences.display.defaultView}
                    onChange={(e) => updatePreference('display', null, 'defaultView', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="grid">Grid View</option>
                    <option value="list">List View</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Shopping Preferences */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center space-x-3">
                <ShoppingBagIcon className="h-6 w-6 text-gray-400" />
                <h2 className="text-xl font-semibold text-gray-900">Shopping Preferences</h2>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                Customize your shopping experience and checkout preferences
              </p>
            </div>

            <div className="p-6 space-y-4">
              <PreferenceSwitch
                enabled={preferences.shopping.saveForLater}
                onChange={(value) => updatePreference('shopping', null, 'saveForLater', value)}
                label="Save Items for Later"
                description="Automatically save cart items when not purchased within 24 hours"
              />

              <PreferenceSwitch
                enabled={preferences.shopping.autoApplyCoupons}
                onChange={(value) => updatePreference('shopping', null, 'autoApplyCoupons', value)}
                label="Auto-Apply Coupons"
                description="Automatically apply available coupons at checkout"
              />

              <PreferenceSwitch
                enabled={preferences.shopping.enableWishlistSharing}
                onChange={(value) => updatePreference('shopping', null, 'enableWishlistSharing', value)}
                label="Wishlist Sharing"
                description="Allow sharing your wishlist with friends and family"
              />

              <PreferenceSwitch
                enabled={preferences.shopping.showPriceHistory}
                onChange={(value) => updatePreference('shopping', null, 'showPriceHistory', value)}
                label="Price History"
                description="Show price history charts on product pages"
              />

              <PreferenceSwitch
                enabled={preferences.shopping.enableComparisons}
                onChange={(value) => updatePreference('shopping', null, 'enableComparisons', value)}
                label="Product Comparisons"
                description="Enable side-by-side product comparison features"
              />

              <PreferenceSwitch
                enabled={preferences.shopping.autoReorder}
                onChange={(value) => updatePreference('shopping', null, 'autoReorder', value)}
                label="Auto-Reorder Suggestions"
                description="Get suggestions to reorder frequently purchased items"
              />

              <PreferenceSwitch
                enabled={preferences.shopping.guestCheckout}
                onChange={(value) => updatePreference('shopping', null, 'guestCheckout', value)}
                label="Guest Checkout"
                description="Allow checkout without creating an account"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end mt-8">
          <button
            onClick={savePreferences}
            className="bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
          >
            Save All Preferences
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserPreferences;