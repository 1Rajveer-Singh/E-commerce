import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>404 - Page Not Found | ElecXo</title>
      </Helmet>
      
      <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
        <div className="max-w-2xl w-full text-center">
          {/* 404 Animation */}
          <div className="mb-8">
            <h1 className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 animate-pulse">
              404
            </h1>
          </div>

          {/* Error Message */}
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Oops! Page Not Found
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              The page you're looking for doesn't exist or has been moved.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Back to Home
            </Link>
            
            <Link
              to="/shop"
              className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg border-2 border-gray-200"
            >
              Browse Products
            </Link>
          </div>

          {/* Helpful Links */}
          <div className="mt-16">
            <p className="text-sm text-gray-500 mb-4">You might be looking for:</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/shop" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Shop
              </Link>
              <span className="text-gray-300">•</span>
              <Link to="/cart" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Cart
              </Link>
              <span className="text-gray-300">•</span>
              <Link to="/orders" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Orders
              </Link>
              <span className="text-gray-300">•</span>
              <Link to="/contact" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Illustration */}
          <div className="mt-12 opacity-20">
            <svg
              className="w-64 h-64 mx-auto"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"
                fill="currentColor"
                className="text-gray-400"
              />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;