import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Mail, Phone, MapPin, Clock, Award, Users, Shield, Zap } from 'lucide-react';

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About Us - Elecxo</title>
        <meta name="description" content="Learn about Elecxo's mission to provide premium electronics and exceptional customer service." />
      </Helmet>

      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">About Elecxo</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your premier destination for cutting-edge electronics and gadgets. 
              We're committed to bringing you the latest technology with exceptional service.
            </p>
          </div>

          {/* Values Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <Shield className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Trust & Security</h3>
              <p className="text-gray-600">Secure transactions and authentic products guaranteed</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <Zap className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Quick and reliable shipping to your doorstep</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <Award className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Quality Products</h3>
              <p className="text-gray-600">Premium electronics from trusted brands</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <Users className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Customer Support</h3>
              <p className="text-gray-600">24/7 support for all your needs</p>
            </div>
          </div>

          {/* Story Section */}
          <div className="bg-white rounded-lg shadow-sm p-8 mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-gray-600 mb-4">
                  Founded in 2020, Elecxo began with a simple mission: to make cutting-edge technology 
                  accessible to everyone. What started as a small online store has grown into a trusted 
                  platform serving thousands of customers worldwide.
                </p>
                <p className="text-gray-600 mb-4">
                  We believe that technology should enhance lives, and we're committed to curating the 
                  best products from leading brands while providing exceptional customer service at 
                  every step of your journey.
                </p>
                <p className="text-gray-600">
                  Today, Elecxo continues to evolve, always staying ahead of the latest trends and 
                  innovations to bring you the future of technology today.
                </p>
              </div>
              <div className="bg-gray-100 rounded-lg p-8 text-center">
                <h3 className="text-2xl font-bold text-primary-600 mb-2">50,000+</h3>
                <p className="text-gray-600 mb-4">Happy Customers</p>
                <h3 className="text-2xl font-bold text-primary-600 mb-2">99.9%</h3>
                <p className="text-gray-600 mb-4">Customer Satisfaction</p>
                <h3 className="text-2xl font-bold text-primary-600 mb-2">24/7</h3>
                <p className="text-gray-600">Support Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutPage;