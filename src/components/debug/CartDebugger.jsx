import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart, addToLocalCart, fetchCart } from '../store/slices/cartSlice';
import toast from 'react-hot-toast';

const CartDebugger = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector(state => state.auth);
  const { items, itemCount, isLoading, error } = useSelector(state => state.cart);
  const [testResults, setTestResults] = useState([]);

  const addTestResult = (test, result, details = '') => {
    setTestResults(prev => [...prev, { 
      test, 
      result: result ? '✅ PASS' : '❌ FAIL', 
      details,
      timestamp: new Date().toLocaleTimeString()
    }]);
  };

  const runCartTests = async () => {
    setTestResults([]);
    
    // Test 1: Check Redux store state
    addTestResult('Redux Cart State', items !== undefined, `Items: ${items?.length || 0}, Count: ${itemCount}`);
    
    // Test 2: Check authentication
    addTestResult('Authentication Status', true, `Authenticated: ${isAuthenticated}, User: ${user?.firstName || 'None'}`);
    
    // Test 3: Test local cart (should work without login)
    try {
      const testProduct = {
        _id: 'test-product-1',
        name: 'Test Product',
        basePrice: 1000,
        salePrice: 900,
        images: [{ url: '', alt: 'Test', isPrimary: true }]
      };
      
      dispatch(addToLocalCart({ product: testProduct, quantity: 1 }));
      addTestResult('Local Cart Addition', true, 'Added test product to local cart');
    } catch (error) {
      addTestResult('Local Cart Addition', false, `Error: ${error.message}`);
    }
    
    // Test 4: Test API cart if authenticated
    if (isAuthenticated) {
      try {
        const resultAction = await dispatch(addToCart({
          productId: '507f1f77bcf86cd799439011', // Test MongoDB ObjectId
          quantity: 1
        }));
        
        if (addToCart.fulfilled.match(resultAction)) {
          addTestResult('API Cart Addition', true, 'API cart addition successful');
        } else {
          addTestResult('API Cart Addition', false, `API Error: ${resultAction.payload}`);
        }
      } catch (error) {
        addTestResult('API Cart Addition', false, `Exception: ${error.message}`);
      }
      
      // Test 5: Fetch cart from API
      try {
        const fetchResult = await dispatch(fetchCart());
        if (fetchCart.fulfilled.match(fetchResult)) {
          addTestResult('Fetch Cart API', true, `Fetched cart with ${fetchResult.payload?.items?.length || 0} items`);
        } else {
          addTestResult('Fetch Cart API', false, `Fetch Error: ${fetchResult.payload}`);
        }
      } catch (error) {
        addTestResult('Fetch Cart API', false, `Exception: ${error.message}`);
      }
    } else {
      addTestResult('API Tests', false, 'User not authenticated - API tests skipped');
    }
  };

  return (
    <div className="fixed top-4 right-4 bg-white border border-gray-300 rounded-lg shadow-lg p-4 max-w-md z-50">
      <h3 className="font-bold text-lg mb-4">🔧 Cart Debugger</h3>
      
      <div className="mb-4">
        <p className="text-sm"><strong>Auth Status:</strong> {isAuthenticated ? '✅ Logged In' : '❌ Guest'}</p>
        <p className="text-sm"><strong>Cart Items:</strong> {itemCount}</p>
        <p className="text-sm"><strong>Loading:</strong> {isLoading ? 'Yes' : 'No'}</p>
        {error && <p className="text-sm text-red-600"><strong>Error:</strong> {error}</p>}
      </div>
      
      <button 
        onClick={runCartTests}
        className="w-full bg-blue-500 text-white px-4 py-2 rounded mb-4 hover:bg-blue-600"
      >
        Run Cart Tests
      </button>
      
      <div className="max-h-64 overflow-y-auto">
        <h4 className="font-semibold mb-2">Test Results:</h4>
        {testResults.map((result, index) => (
          <div key={index} className="text-xs mb-2 p-2 bg-gray-50 rounded">
            <div className="font-semibold">{result.test}: {result.result}</div>
            <div className="text-gray-600">{result.details}</div>
            <div className="text-gray-400">{result.timestamp}</div>
          </div>
        ))}
        {testResults.length === 0 && (
          <p className="text-gray-500 text-sm">Click "Run Cart Tests" to diagnose issues</p>
        )}
      </div>
    </div>
  );
};

export default CartDebugger;