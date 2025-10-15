import React, { createContext, useContext, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { initializeAuth, updateActivity, selectIsAuthenticated } from '../store/slices/authSlice';

const AuthContext = createContext(null);

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);

  useEffect(() => {
    // Initialize auth state from stored tokens on app start
    dispatch(initializeAuth());

    // Set up activity tracking
    const trackActivity = () => {
      if (isAuthenticated) {
        dispatch(updateActivity());
      }
    };

    // Track various user activities
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    
    events.forEach(event => {
      document.addEventListener(event, trackActivity, true);
    });

    // Set up session timeout check
    const sessionInterval = setInterval(() => {
      if (isAuthenticated) {
        const lastActivity = localStorage.getItem('lastActivity');
        const sessionTimeout = 30 * 60 * 1000; // 30 minutes
        
        if (lastActivity && (Date.now() - parseInt(lastActivity)) > sessionTimeout) {
          // Auto-logout due to inactivity
          dispatch({ type: 'auth/logoutUser/fulfilled' });
          localStorage.removeItem('lastActivity');
        }
      }
    }, 60000); // Check every minute

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, trackActivity, true);
      });
      clearInterval(sessionInterval);
    };
  }, [dispatch, isAuthenticated]);

  // Update last activity in localStorage whenever activity is tracked
  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem('lastActivity', Date.now().toString());
    }
  }, [isAuthenticated]);

  const value = {
    isAuthenticated
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;