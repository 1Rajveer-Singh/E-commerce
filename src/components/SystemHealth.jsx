import React, { useState, useEffect } from 'react';
import { CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const SystemHealth = () => {
  const [health, setHealth] = useState({
    frontend: 'checking',
    backend: 'checking',
    database: 'unknown',
    lastCheck: null
  });

  const checkHealth = async () => {
    const startTime = Date.now();
    
    // Frontend is always healthy if this component is running
    setHealth(prev => ({ ...prev, frontend: 'healthy' }));

    // Check backend
    try {
      const backendResponse = await fetch('/api/health', {
        method: 'GET',
        timeout: 5000,
        headers: { 'Content-Type': 'application/json' }
      });

      if (backendResponse.ok) {
        const data = await backendResponse.json();
        setHealth(prev => ({ 
          ...prev, 
          backend: 'healthy',
          database: data.database ? 'healthy' : 'unknown',
          lastCheck: new Date().toLocaleTimeString()
        }));
      } else {
        setHealth(prev => ({ 
          ...prev, 
          backend: 'error',
          lastCheck: new Date().toLocaleTimeString()
        }));
      }
    } catch (error) {
      console.log('Backend health check failed:', error.message);
      setHealth(prev => ({ 
        ...prev, 
        backend: 'offline',
        database: 'unknown',
        lastCheck: new Date().toLocaleTimeString()
      }));
    }
  };

  useEffect(() => {
    checkHealth();
    
    // Check every 30 seconds
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy': return <CheckCircleIcon className="h-4 w-4 text-green-500" />;
      case 'error': return <ExclamationTriangleIcon className="h-4 w-4 text-yellow-500" />;
      case 'offline': return <XCircleIcon className="h-4 w-4 text-red-500" />;
      default: return <div className="h-4 w-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'healthy': return 'Online';
      case 'error': return 'Error';
      case 'offline': return 'Offline';
      case 'checking': return 'Checking...';
      default: return 'Unknown';
    }
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg border max-w-sm z-50">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-900 text-sm">System Status</h3>
        <button 
          onClick={checkHealth}
          className="text-xs text-blue-600 hover:text-blue-800"
        >
          Refresh
        </button>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-600">Frontend:</span>
          <div className="flex items-center space-x-1">
            {getStatusIcon(health.frontend)}
            <span className="text-xs font-medium">{getStatusText(health.frontend)}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-600">Backend API:</span>
          <div className="flex items-center space-x-1">
            {getStatusIcon(health.backend)}
            <span className="text-xs font-medium">{getStatusText(health.backend)}</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-600">Database:</span>
          <div className="flex items-center space-x-1">
            {getStatusIcon(health.database)}
            <span className="text-xs font-medium">{getStatusText(health.database)}</span>
          </div>
        </div>
      </div>
      
      {health.lastCheck && (
        <div className="mt-2 pt-2 border-t border-gray-100">
          <span className="text-xs text-gray-500">Last check: {health.lastCheck}</span>
        </div>
      )}
      
      {health.backend === 'offline' && (
        <div className="mt-2 pt-2 border-t border-gray-100">
          <div className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded">
            Using demo data mode
          </div>
        </div>
      )}
    </div>
  );
};

export default SystemHealth;