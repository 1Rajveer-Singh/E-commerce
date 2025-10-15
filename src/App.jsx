import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { HelmetProvider } from 'react-helmet-async';
import { store } from './store/store';
import ErrorBoundary from './components/common/ErrorBoundary';
import AuthProvider from './contexts/AuthContext';
import { useResponsive } from './utils/responsive.jsx';
import PerformanceOptimizer, { CriticalCSS } from './components/PerformanceOptimizer';
import SystemHealth from './components/SystemHealth';
import NetworkStatus from './components/NetworkStatus';
import { MobileEnhancements } from './components/PWAInstallPrompt';
import HomepageCover from './components/HomepageCover';

// Performance optimized imports with code splitting
import { LazyPages } from './utils/codeSplitting.jsx';

// Layout Components
import Header from './components/layout/Header';

import Breadcrumbs from './components/layout/Breadcrumbs';
import MobileBottomNavigation, { 
  MobileTopBar, 
  MobileSearchBar, 
  MobileBottomSpacer 
} from './components/MobileNavigation';

// Pages
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import DashboardPage from './pages/DashboardPage';
import SignupPage from './pages/SignupPage';

// Mobile-optimized pages
import MobileProductDetail from './pages/MobileProductDetail';
import MobileCart from './pages/MobileCart';
import MobileCheckout from './pages/MobileCheckout';
import MobileShop from './pages/MobileShop';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import EmailVerificationPage from './pages/auth/EmailVerificationPage';
import ProfilePage from './pages/user/ProfilePage';
import WishlistPage from './pages/user/WishlistPage';
import OrderHistoryPage from './pages/user/OrderHistoryPage';
import AddressBook from './pages/AddressBook';
import PaymentMethods from './pages/PaymentMethods';
import UserPreferences from './pages/UserPreferences';
import OrderHistory from './pages/OrderHistory';
import OrderDetails from './pages/OrderDetails';
import OrderTracking from './pages/OrderTracking';
import Invoice from './pages/Invoice';
import AdminDashboard from './pages/admin/AdminDashboard';
import CustomerSegments from './pages/admin/CustomerSegments';
import AnalyticsDashboard from './pages/admin/AnalyticsDashboard';
import EnhancedWishlist from './pages/EnhancedWishlist';
import AdvancedSearch from './pages/AdvancedSearch';
import SocialFeatures from './pages/SocialFeatures';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import NotFound from './pages/NotFound';

// Protected Route Component
import ProtectedRoute from './components/ProtectedRoute';

// Styles
import './App.css';

// Create a client for React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function AppContent() {
  const { isMobile } = useResponsive();

  return (
    <div className="min-h-screen w-full flex flex-col bg-gray-50">
      {/* Mobile Top Bar */}
      {isMobile && <MobileTopBar />}
      
      {/* Desktop Header */}
      {!isMobile && <Header />}
      
      {/* Mobile Search Bar */}
      {isMobile && <MobileSearchBar />}
      
      {/* Breadcrumbs - Desktop Only */}
      {!isMobile && <Breadcrumbs />}
      
      <main className="flex-1 w-full pb-safe">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/shop" element={isMobile ? <MobileShop /> : <ShopPage />} />
          <Route path="/category/:category" element={<ProductListPage />} />
          <Route path="/products" element={<ProductListPage />} />
          <Route path="/product/:id" element={isMobile ? <MobileProductDetail /> : <ProductDetailPage />} />
          <Route path="/cart" element={isMobile ? <MobileCart /> : <CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
          <Route path="/verify-email/:token" element={<EmailVerificationPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          
          {/* Protected Routes */}
          <Route 
            path="/checkout" 
            element={
              <ProtectedRoute>
                {isMobile ? <MobileCheckout /> : <CheckoutPage />}
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/wishlist" 
            element={
              <ProtectedRoute>
                <WishlistPage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/orders" 
            element={
              <ProtectedRoute>
                <OrderHistoryPage />
              </ProtectedRoute>
            } 
          />
          
          {/* New User Account Routes */}
          <Route 
            path="/account" 
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/account/addresses" 
            element={
              <ProtectedRoute>
                <AddressBook />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/account/payments" 
            element={
              <ProtectedRoute>
                <PaymentMethods />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/account/preferences" 
            element={
              <ProtectedRoute>
                <UserPreferences />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/account/orders" 
            element={
              <ProtectedRoute>
                <OrderHistory />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/account/orders/:orderId" 
            element={
              <ProtectedRoute>
                <OrderDetails />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/track-order" 
            element={<OrderTracking />} 
          />
          <Route 
            path="/invoice/:orderId" 
            element={
              <ProtectedRoute>
                <Invoice />
              </ProtectedRoute>
            } 
          />
          
          {/* Advanced Features Routes */}
          <Route 
            path="/wishlist-enhanced" 
            element={
              <ProtectedRoute>
                <EnhancedWishlist />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/search" 
            element={<AdvancedSearch />} 
          />
          <Route 
            path="/community" 
            element={<SocialFeatures />} 
          />
          
          {/* Admin Routes */}
          <Route 
            path="/admin/*" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/segments" 
            element={
              <ProtectedRoute requiredRole="admin">
                <CustomerSegments />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/analytics" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AnalyticsDashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* 404 Not Found - Must be last */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        
        {/* Mobile Bottom Spacer */}
        {isMobile && <MobileBottomSpacer />}
      </main>
      
      
      
      {/* Mobile Bottom Navigation */}
      {isMobile && <MobileBottomNavigation />}
    </div>
  );
}

// Loading fallback component
function LoadingFallback() {
  return (
    <div className="loading-fallback">
      <div className="loading-spinner"></div>
      <p>Loading...</p>
    </div>
  );
}

function App() {
  return (
    <HelmetProvider>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <ErrorBoundary>
            <AuthProvider>
              <Router
                future={{
                  v7_startTransition: true,
                  v7_relativeSplatPath: true
                }}
              >
                <Suspense fallback={<LoadingFallback />}>
                  <AppContent />
                </Suspense>
              </Router>
            </AuthProvider>
          </ErrorBoundary>
          <Toaster
            position="bottom-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                theme: {
                  primary: '#4ade80',
                  secondary: '#000',
                },
              },
              error: {
                duration: 4000,
                theme: {
                  primary: '#ef4444',
                  secondary: '#000',
                },
              },
            }}
          />
        </QueryClientProvider>
      </Provider>
    </HelmetProvider>
  );
}

export default App;
