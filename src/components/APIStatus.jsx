import React, { useState, useEffect } from 'react';

const APIStatus = () => {
  const [status, setStatus] = useState('checking');
  const [error, setError] = useState(null);
  const [responseTime, setResponseTime] = useState(null);

  useEffect(() => {
    const checkAPI = async () => {
      const startTime = Date.now();
      
      try {
        const response = await fetch('/api/health', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        
        const endTime = Date.now();
        setResponseTime(endTime - startTime);
        
        if (response.ok) {
          const data = await response.json();
          setStatus('connected');
          console.log('API Response:', data);
        } else {
          setStatus('error');
          setError(`HTTP ${response.status}: ${response.statusText}`);
        }
      } catch (err) {
        setStatus('disconnected');
        setError(err.message);
        console.error('API Connection Error:', err);
      }
    };

    checkAPI();
    
    // Check every 30 seconds
    const interval = setInterval(checkAPI, 30000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = () => {
    switch (status) {
      case 'connected': return 'text-green-600';
      case 'disconnected': return 'text-red-600';
      case 'error': return 'text-yellow-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'connected': return '🟢';
      case 'disconnected': return '🔴';
      case 'error': return '🟡';
      default: return '🔄';
    }
  };

  return (
    <div className="fixed bottom-4 left-4 bg-white p-3 rounded-lg shadow-lg border text-sm z-50">
      <div className="flex items-center space-x-2">
        <span>{getStatusIcon()}</span>
        <span className={`font-medium ${getStatusColor()}`}>
          API: {status === 'checking' ? 'Checking...' : status}
        </span>
      </div>
      
      {responseTime && (
        <div className="text-xs text-gray-500 mt-1">
          Response: {responseTime}ms
        </div>
      )}
      
      {error && (
        <div className="text-xs text-red-500 mt-1 max-w-xs break-words">
          {error}
        </div>
      )}
      
      {status === 'disconnected' && (
        <div className="text-xs text-gray-500 mt-1">
          Using fallback data
        </div>
      )}
    </div>
  );
};

export default APIStatus;