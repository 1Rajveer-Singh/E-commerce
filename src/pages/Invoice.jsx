import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeftIcon,
  PrinterIcon,
  DocumentArrowDownIcon,
  EnvelopeIcon,
  BuildingOfficeIcon,
  CreditCardIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Invoice = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [invoiceData, setInvoiceData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInvoiceData = async () => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const mockInvoiceData = {
          invoice: {
            number: 'INV-2024-0001',
            date: '2024-01-15T10:30:00Z',
            dueDate: '2024-02-14T23:59:59Z',
            status: 'paid'
          },
          order: {
            id: orderId,
            orderNumber: 'ORD001234',
            date: '2024-01-15T10:30:00Z'
          },
          company: {
            name: 'Fashion Store Inc.',
            address: '123 Business Ave',
            city: 'New York',
            state: 'NY',
            zipCode: '10001',
            country: 'United States',
            phone: '+1 (555) 123-4567',
            email: 'billing@fashionstore.com',
            website: 'www.fashionstore.com',
            taxId: 'TAX123456789'
          },
          customer: {
            name: 'John Doe',
            email: 'john@example.com',
            billingAddress: {
              address: '456 Customer St',
              apartment: 'Apt 4B',
              city: 'New York',
              state: 'NY',
              zipCode: '10002',
              country: 'United States'
            }
          },
          items: [
            {
              id: 1,
              name: 'Wireless Bluetooth Headphones - Premium Sound Quality',
              sku: 'WBH-001-BLK',
              quantity: 1,
              unitPrice: 199.99,
              total: 199.99
            },
            {
              id: 2,
              name: 'Premium Phone Case - Shockproof Design',
              sku: 'PPC-002-CLR',
              quantity: 1,
              unitPrice: 49.99,
              total: 49.99
            }
          ],
          calculations: {
            subtotal: 249.98,
            discount: 0,
            shipping: 9.99,
            tax: 20.80,
            total: 280.77
          },
          payment: {
            method: 'Credit Card',
            reference: 'TXN_123456789',
            date: '2024-01-15T10:35:00Z'
          },
          notes: 'Thank you for your business! Items will be shipped within 1-2 business days.'
        };

        setInvoiceData(mockInvoiceData);
      } catch (error) {
        toast.error('Failed to load invoice');
        navigate('/admin/orders');
      } finally {
        setLoading(false);
      }
    };

    fetchInvoiceData();
  }, [orderId, navigate]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // In a real app, this would generate and download a PDF
    toast.success('Invoice downloaded successfully');
  };

  const handleEmailInvoice = () => {
    // In a real app, this would send the invoice via email
    toast.success('Invoice sent to customer email');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatAddress = (address) => {
    const parts = [
      address.address,
      address.apartment,
      `${address.city}, ${address.state} ${address.zipCode}`,
      address.country
    ].filter(Boolean);
    
    return parts;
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

  if (!invoiceData) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Invoice Not Found</h2>
            <p className="text-gray-600 mb-6">The invoice you're looking for doesn't exist.</p>
            <button
              onClick={() => navigate('/admin/orders')}
              className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200"
            >
              Back to Orders
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header with Actions */}
        <div className="no-print mb-8">
          <button
            onClick={() => navigate('/admin/orders')}
            className="flex items-center text-gray-600 hover:text-gray-800 transition-colors duration-200 mb-4"
          >
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Back to Orders
          </button>
          
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Invoice #{invoiceData.invoice.number}
              </h1>
              <p className="text-gray-600 mt-1">
                Order #{invoiceData.order.orderNumber}
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={handleEmailInvoice}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                <EnvelopeIcon className="h-4 w-4" />
                <span>Email</span>
              </button>
              
              <button
                onClick={handleDownload}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                <DocumentArrowDownIcon className="h-4 w-4" />
                <span>Download PDF</span>
              </button>
              
              <button
                onClick={handlePrint}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
              >
                <PrinterIcon className="h-4 w-4" />
                <span>Print</span>
              </button>
            </div>
          </div>
        </div>

        {/* Invoice Content */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          {/* Invoice Header */}
          <div className="p-8 border-b border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Company Info */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <BuildingOfficeIcon className="h-8 w-8 text-blue-600" />
                  <h2 className="text-2xl font-bold text-gray-900">
                    {invoiceData.company.name}
                  </h2>
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  {formatAddress({
                    address: invoiceData.company.address,
                    city: invoiceData.company.city,
                    state: invoiceData.company.state,
                    zipCode: invoiceData.company.zipCode,
                    country: invoiceData.company.country
                  }).map((line, index) => (
                    <div key={index}>{line}</div>
                  ))}
                  <div className="mt-2">
                    <div>Phone: {invoiceData.company.phone}</div>
                    <div>Email: {invoiceData.company.email}</div>
                    <div>Website: {invoiceData.company.website}</div>
                  </div>
                </div>
              </div>

              {/* Invoice Details */}
              <div className="text-right">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">INVOICE</h1>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Invoice #: </span>
                    <span className="text-gray-900">{invoiceData.invoice.number}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Invoice Date: </span>
                    <span className="text-gray-900">{formatDate(invoiceData.invoice.date)}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Due Date: </span>
                    <span className="text-gray-900">{formatDate(invoiceData.invoice.dueDate)}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Order #: </span>
                    <span className="text-gray-900">{invoiceData.order.orderNumber}</span>
                  </div>
                </div>
                
                {/* Payment Status */}
                <div className="mt-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    invoiceData.invoice.status === 'paid' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {invoiceData.invoice.status === 'paid' ? 'PAID' : 'PENDING'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bill To Section */}
          <div className="p-8 border-b border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Bill To:</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <div className="font-medium text-gray-900">{invoiceData.customer.name}</div>
                  <div>{invoiceData.customer.email}</div>
                  <div className="mt-2">
                    {formatAddress(invoiceData.customer.billingAddress).map((line, index) => (
                      <div key={index}>{line}</div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Payment Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Payment Information:</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <div>
                    <span className="font-medium">Method: </span>
                    {invoiceData.payment.method}
                  </div>
                  <div>
                    <span className="font-medium">Reference: </span>
                    {invoiceData.payment.reference}
                  </div>
                  <div>
                    <span className="font-medium">Date: </span>
                    {formatDate(invoiceData.payment.date)}
                  </div>
                  <div className="mt-2">
                    <span className="font-medium">Tax ID: </span>
                    {invoiceData.company.taxId}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Items Table */}
          <div className="overflow-hidden">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-8 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    SKU
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Unit Price
                  </th>
                  <th className="px-8 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {invoiceData.items.map((item) => (
                  <tr key={item.id}>
                    <td className="px-8 py-4">
                      <div className="text-sm font-medium text-gray-900">{item.name}</div>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">
                      {item.sku}
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-gray-600">
                      {item.quantity}
                    </td>
                    <td className="px-6 py-4 text-right text-sm text-gray-600">
                      ${item.unitPrice.toFixed(2)}
                    </td>
                    <td className="px-8 py-4 text-right text-sm font-medium text-gray-900">
                      ${item.total.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals */}
          <div className="p-8 bg-gray-50">
            <div className="flex justify-end">
              <div className="w-full max-w-md space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="text-gray-900">${invoiceData.calculations.subtotal.toFixed(2)}</span>
                </div>
                
                {invoiceData.calculations.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Discount:</span>
                    <span className="text-gray-900">-${invoiceData.calculations.discount.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping:</span>
                  <span className="text-gray-900">${invoiceData.calculations.shipping.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax:</span>
                  <span className="text-gray-900">${invoiceData.calculations.tax.toFixed(2)}</span>
                </div>
                
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span className="text-gray-900">Total:</span>
                    <span className="text-gray-900">${invoiceData.calculations.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Notes and Terms */}
          {invoiceData.notes && (
            <div className="p-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Notes:</h3>
              <p className="text-sm text-gray-600">{invoiceData.notes}</p>
            </div>
          )}

          {/* Footer */}
          <div className="p-8 bg-gray-900 text-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Contact Information</h4>
                <div className="space-y-1 text-gray-300">
                  <div>{invoiceData.company.phone}</div>
                  <div>{invoiceData.company.email}</div>
                  <div>{invoiceData.company.website}</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Payment Terms</h4>
                <div className="text-gray-300">
                  <div>Net 30 days</div>
                  <div>Late fee: 1.5% per month</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">Return Policy</h4>
                <div className="text-gray-300">
                  <div>30-day return policy</div>
                  <div>Items must be in original condition</div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-gray-700 text-center text-xs text-gray-400">
              <p>This is a computer-generated invoice. Thank you for your business!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx>{`
        @media print {
          .no-print {
            display: none !important;
          }
          
          body {
            background: white !important;
          }
          
          .container {
            max-width: none !important;
            padding: 0 !important;
          }
          
          .shadow-lg {
            box-shadow: none !important;
          }
          
          .rounded-lg {
            border-radius: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Invoice;