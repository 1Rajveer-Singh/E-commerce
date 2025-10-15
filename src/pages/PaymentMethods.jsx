import React, { useState, useEffect } from 'react';
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  CreditCardIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const PaymentMethods = () => {
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingMethod, setEditingMethod] = useState(null);
  const [formData, setFormData] = useState({
    type: 'credit_card',
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    cardholderName: '',
    billingAddress: '',
    isDefault: false,
    nickname: ''
  });

  const cardTypes = [
    { name: 'Visa', pattern: /^4/, icon: '💳' },
    { name: 'Mastercard', pattern: /^5[1-5]/, icon: '💳' },
    { name: 'American Express', pattern: /^3[47]/, icon: '💳' },
    { name: 'Discover', pattern: /^6/, icon: '💳' }
  ];

  const months = [
    { value: '01', label: '01 - January' },
    { value: '02', label: '02 - February' },
    { value: '03', label: '03 - March' },
    { value: '04', label: '04 - April' },
    { value: '05', label: '05 - May' },
    { value: '06', label: '06 - June' },
    { value: '07', label: '07 - July' },
    { value: '08', label: '08 - August' },
    { value: '09', label: '09 - September' },
    { value: '10', label: '10 - October' },
    { value: '11', label: '11 - November' },
    { value: '12', label: '12 - December' }
  ];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 20 }, (_, i) => currentYear + i);

  useEffect(() => {
    fetchPaymentMethods();
  }, []);

  const fetchPaymentMethods = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockPaymentMethods = [
        {
          id: 'pm_001',
          type: 'credit_card',
          cardType: 'Visa',
          cardNumber: '**** **** **** 4242',
          expiryMonth: '12',
          expiryYear: '2027',
          cardholderName: 'John Doe',
          billingAddress: '123 Main St, New York, NY 10001',
          isDefault: true,
          nickname: 'Personal Visa',
          isExpired: false,
          createdAt: '2023-01-15T10:00:00Z',
          updatedAt: '2023-06-15T14:30:00Z'
        },
        {
          id: 'pm_002',
          type: 'credit_card',
          cardType: 'Mastercard',
          cardNumber: '**** **** **** 5555',
          expiryMonth: '08',
          expiryYear: '2025',
          cardholderName: 'John Doe',
          billingAddress: '456 Business Ave, New York, NY 10002',
          isDefault: false,
          nickname: 'Work Card',
          isExpired: false,
          createdAt: '2023-03-10T09:00:00Z',
          updatedAt: '2023-03-10T09:00:00Z'
        },
        {
          id: 'pm_003',
          type: 'credit_card',
          cardType: 'American Express',
          cardNumber: '**** ****** *1005',
          expiryMonth: '03',
          expiryYear: '2024',
          cardholderName: 'John Doe',
          billingAddress: '123 Main St, New York, NY 10001',
          isDefault: false,
          nickname: 'Old Amex',
          isExpired: true,
          createdAt: '2022-01-10T09:00:00Z',
          updatedAt: '2022-01-10T09:00:00Z'
        }
      ];

      setPaymentMethods(mockPaymentMethods);
    } catch (error) {
      toast.error('Failed to load payment methods');
    } finally {
      setLoading(false);
    }
  };

  const detectCardType = (number) => {
    const cleaned = number.replace(/\D/g, '');
    for (const cardType of cardTypes) {
      if (cardType.pattern.test(cleaned)) {
        return cardType.name;
      }
    }
    return 'Unknown';
  };

  const formatCardNumber = (value) => {
    const cleaned = value.replace(/\D/g, '');
    const formatted = cleaned.replace(/(.{4})/g, '$1 ').trim();
    return formatted.substring(0, 19); // Max 16 digits + 3 spaces
  };

  const maskCardNumber = (number) => {
    const cleaned = number.replace(/\D/g, '');
    const cardType = detectCardType(cleaned);
    
    if (cardType === 'American Express') {
      return `**** ****** *${cleaned.slice(-4)}`;
    }
    return `**** **** **** ${cleaned.slice(-4)}`;
  };

  const isCardExpired = (month, year) => {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1;
    const currentYear = currentDate.getFullYear();
    
    return parseInt(year) < currentYear || 
           (parseInt(year) === currentYear && parseInt(month) < currentMonth);
  };

  const handleInputChange = (field, value) => {
    if (field === 'cardNumber') {
      value = formatCardNumber(value);
    }
    
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const resetForm = () => {
    setFormData({
      type: 'credit_card',
      cardNumber: '',
      expiryMonth: '',
      expiryYear: '',
      cvv: '',
      cardholderName: '',
      billingAddress: '',
      isDefault: false,
      nickname: ''
    });
    setEditingMethod(null);
    setShowForm(false);
  };

  const handleEdit = (method) => {
    // For security, don't populate actual card number when editing
    setFormData({
      ...method,
      cardNumber: '',
      cvv: ''
    });
    setEditingMethod(method.id);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.cardNumber || !formData.expiryMonth || !formData.expiryYear || 
        !formData.cvv || !formData.cardholderName) {
      toast.error('Please fill in all required fields');
      return;
    }

    const cardNumber = formData.cardNumber.replace(/\D/g, '');
    if (cardNumber.length < 13 || cardNumber.length > 19) {
      toast.error('Please enter a valid card number');
      return;
    }

    if (formData.cvv.length < 3 || formData.cvv.length > 4) {
      toast.error('Please enter a valid CVV');
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (editingMethod) {
        // Update existing payment method (only update metadata, not actual card details)
        setPaymentMethods(prev => prev.map(method => 
          method.id === editingMethod 
            ? { 
                ...method, 
                cardholderName: formData.cardholderName,
                billingAddress: formData.billingAddress,
                nickname: formData.nickname,
                isDefault: formData.isDefault,
                updatedAt: new Date().toISOString()
              }
            : formData.isDefault ? { ...method, isDefault: false } : method
        ));
        toast.success('Payment method updated successfully');
      } else {
        // Add new payment method
        const cardType = detectCardType(cardNumber);
        const newMethod = {
          id: `pm_${Date.now()}`,
          type: 'credit_card',
          cardType,
          cardNumber: maskCardNumber(cardNumber),
          expiryMonth: formData.expiryMonth,
          expiryYear: formData.expiryYear,
          cardholderName: formData.cardholderName,
          billingAddress: formData.billingAddress,
          isDefault: formData.isDefault,
          nickname: formData.nickname,
          isExpired: isCardExpired(formData.expiryMonth, formData.expiryYear),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };
        
        setPaymentMethods(prev => {
          const updatedMethods = formData.isDefault 
            ? prev.map(method => ({ ...method, isDefault: false }))
            : prev;
          return [...updatedMethods, newMethod];
        });
        toast.success('Payment method added successfully');
      }
      
      resetForm();
    } catch (error) {
      toast.error('Failed to save payment method');
    }
  };

  const handleDelete = async (methodId) => {
    const method = paymentMethods.find(m => m.id === methodId);
    
    if (method?.isDefault) {
      toast.error('Cannot delete default payment method');
      return;
    }

    if (!window.confirm('Are you sure you want to delete this payment method?')) {
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setPaymentMethods(prev => prev.filter(method => method.id !== methodId));
      toast.success('Payment method deleted successfully');
    } catch (error) {
      toast.error('Failed to delete payment method');
    }
  };

  const handleSetDefault = async (methodId) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setPaymentMethods(prev => prev.map(method => ({
        ...method,
        isDefault: method.id === methodId
      })));
      
      toast.success('Default payment method updated');
    } catch (error) {
      toast.error('Failed to update default payment method');
    }
  };

  const getCardIcon = (cardType) => {
    const card = cardTypes.find(type => type.name === cardType);
    return card ? card.icon : '💳';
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
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Payment Methods</h1>
            <p className="text-gray-600 mt-1">
              Manage your saved payment methods for faster checkout
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
          >
            <PlusIcon className="h-5 w-5" />
            <span>Add Payment Method</span>
          </button>
        </div>

        {/* Security Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
          <div className="flex items-start space-x-3">
            <ShieldCheckIcon className="h-6 w-6 text-blue-600 mt-0.5" />
            <div>
              <h3 className="text-sm font-medium text-blue-800">Your payment information is secure</h3>
              <p className="text-sm text-blue-700 mt-1">
                We use industry-standard encryption to protect your payment data. Your full card numbers are never stored on our servers.
              </p>
            </div>
          </div>
        </div>

        {/* Payment Method Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl bg-white rounded-lg shadow-lg">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  {editingMethod ? 'Edit Payment Method' : 'Add New Payment Method'}
                </h2>
                {editingMethod && (
                  <p className="text-sm text-gray-600 mt-1">
                    For security reasons, you'll need to re-enter your card details to update this method.
                  </p>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nickname */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nickname (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.nickname}
                    onChange={(e) => handleInputChange('nickname', e.target.value)}
                    placeholder="e.g. Personal Card, Work Card"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Card Number */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Card Number *
                  </label>
                  <input
                    type="text"
                    value={formData.cardNumber}
                    onChange={(e) => handleInputChange('cardNumber', e.target.value)}
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                  {formData.cardNumber && (
                    <p className="text-sm text-gray-600 mt-1">
                      Detected: {detectCardType(formData.cardNumber)}
                    </p>
                  )}
                </div>

                {/* Expiry and CVV */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Expiry Month *
                    </label>
                    <select
                      value={formData.expiryMonth}
                      onChange={(e) => handleInputChange('expiryMonth', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Month</option>
                      {months.map(month => (
                        <option key={month.value} value={month.value}>
                          {month.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Expiry Year *
                    </label>
                    <select
                      value={formData.expiryYear}
                      onChange={(e) => handleInputChange('expiryYear', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="">Year</option>
                      {years.map(year => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      CVV *
                    </label>
                    <input
                      type="text"
                      value={formData.cvv}
                      onChange={(e) => handleInputChange('cvv', e.target.value.replace(/\D/g, '').substring(0, 4))}
                      placeholder="123"
                      maxLength="4"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                {/* Cardholder Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cardholder Name *
                  </label>
                  <input
                    type="text"
                    value={formData.cardholderName}
                    onChange={(e) => handleInputChange('cardholderName', e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                {/* Billing Address */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Billing Address
                  </label>
                  <input
                    type="text"
                    value={formData.billingAddress}
                    onChange={(e) => handleInputChange('billingAddress', e.target.value)}
                    placeholder="123 Main St, City, State 12345"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Default Payment Method Checkbox */}
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="isDefault"
                    checked={formData.isDefault}
                    onChange={(e) => handleInputChange('isDefault', e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="isDefault" className="ml-2 block text-sm text-gray-700">
                    Set as default payment method
                  </label>
                </div>

                {/* Form Actions */}
                <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
                  >
                    {editingMethod ? 'Update Payment Method' : 'Add Payment Method'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Payment Methods List */}
        <div className="space-y-4">
          {paymentMethods.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg shadow-sm">
              <CreditCardIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No payment methods yet</h3>
              <p className="text-gray-600 mb-4">
                Add a payment method for faster and more secure checkout
              </p>
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
              >
                Add Payment Method
              </button>
            </div>
          ) : (
            paymentMethods.map((method) => (
              <div
                key={method.id}
                className={`bg-white rounded-lg shadow-sm p-6 border-2 transition-colors duration-200 ${
                  method.isDefault ? 'border-blue-200 bg-blue-50' : 'border-transparent'
                } ${method.isExpired ? 'opacity-75' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="text-2xl">{getCardIcon(method.cardType)}</span>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {method.nickname || `${method.cardType} ${method.cardNumber.slice(-4)}`}
                        </h3>
                        <p className="text-sm text-gray-600">{method.cardNumber}</p>
                      </div>
                      {method.isDefault && (
                        <span className="flex items-center space-x-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                          <CheckCircleIcon className="h-3 w-3" />
                          <span>Default</span>
                        </span>
                      )}
                      {method.isExpired && (
                        <span className="flex items-center space-x-1 bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                          <ExclamationTriangleIcon className="h-3 w-3" />
                          <span>Expired</span>
                        </span>
                      )}
                    </div>
                    
                    <div className="space-y-1 text-gray-600 text-sm">
                      <p><span className="font-medium">Name:</span> {method.cardholderName}</p>
                      <p><span className="font-medium">Expires:</span> {method.expiryMonth}/{method.expiryYear}</p>
                      {method.billingAddress && (
                        <p><span className="font-medium">Billing:</span> {method.billingAddress}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 ml-4">
                    {!method.isDefault && !method.isExpired && (
                      <button
                        onClick={() => handleSetDefault(method.id)}
                        className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                      >
                        Set Default
                      </button>
                    )}
                    <button
                      onClick={() => handleEdit(method)}
                      className="p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                    >
                      <PencilIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(method.id)}
                      className="p-2 text-gray-400 hover:text-red-600 transition-colors duration-200"
                      disabled={method.isDefault}
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentMethods;