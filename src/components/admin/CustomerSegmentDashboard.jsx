import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const SEGMENT_COLORS = {
  Champions: '#10b981',
  'Loyal Customers': '#3b82f6',
  'Potential Loyalists': '#f59e0b',
  'At Risk': '#ef4444',
  'Lost Customers': '#6b7280',
};

const CustomerSegmentDashboard = () => {
  const [segments, setSegments] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSegment, setSelectedSegment] = useState(null);

  useEffect(() => {
    fetchSegments();
  }, []);

  const fetchSegments = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/ml/segmentation/segments');
      
      if (response.data.success) {
        setSegments(response.data.data);
      }
    } catch (err) {
      console.error('Error fetching segments:', err);
      setError('Failed to load customer segments. Please ensure ML service is running.');
    } finally {
      setLoading(false);
    }
  };

  const fetchSegmentDetails = async (segmentName) => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/ml/segmentation/segment/${encodeURIComponent(segmentName)}`
      );
      
      if (response.data.success) {
        setSelectedSegment({ name: segmentName, ...response.data.data });
      }
    } catch (err) {
      console.error('Error fetching segment details:', err);
    }
  };

  // Prepare data for charts
  const getPieChartData = () => {
    if (!segments) return [];
    
    return Object.entries(segments).map(([name, data]) => ({
      name,
      value: data.characteristics?.size || 0,
      percentage: data.characteristics?.percentage || 0,
    }));
  };

  const getRevenueData = () => {
    if (!segments) return [];
    
    return Object.entries(segments).map(([name, data]) => ({
      name: name.length > 15 ? name.substring(0, 15) + '...' : name,
      revenue: data.characteristics?.avg_monetary || 0,
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <h2 className="text-red-800 text-xl font-bold mb-2">Error</h2>
          <p className="text-red-600">{error}</p>
          <button
            onClick={fetchSegments}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Customer Segment Analysis</h1>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {segments &&
          Object.entries(segments).map(([name, data]) => (
            <div
              key={name}
              onClick={() => fetchSegmentDetails(name)}
              className="bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow"
              style={{ borderTop: `4px solid ${SEGMENT_COLORS[name]}` }}
            >
              <h3 className="font-semibold text-gray-700 mb-2">{name}</h3>
              <p className="text-3xl font-bold" style={{ color: SEGMENT_COLORS[name] }}>
                {data.characteristics?.size || 0}
              </p>
              <p className="text-sm text-gray-500">
                {data.characteristics?.percentage || 0}% of customers
              </p>
            </div>
          ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Pie Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Customer Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={getPieChartData()}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${entry.percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {getPieChartData().map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={SEGMENT_COLORS[entry.name]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Average Revenue by Segment</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={getRevenueData()}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="revenue" fill="#3b82f6" name="Avg Revenue ($)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Segment Details */}
      {selectedSegment && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-2xl font-semibold">{selectedSegment.name}</h2>
            <button
              onClick={() => setSelectedSegment(null)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Recency</h3>
              <p className="text-2xl font-bold text-blue-600">
                {selectedSegment.characteristics?.avg_recency?.toFixed(1) || 0} days
              </p>
              <p className="text-sm text-gray-500">Average days since last purchase</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Frequency</h3>
              <p className="text-2xl font-bold text-green-600">
                {selectedSegment.characteristics?.avg_frequency?.toFixed(1) || 0}
              </p>
              <p className="text-sm text-gray-500">Average number of purchases</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Monetary</h3>
              <p className="text-2xl font-bold text-purple-600">
                ${selectedSegment.characteristics?.avg_monetary?.toFixed(2) || 0}
              </p>
              <p className="text-sm text-gray-500">Average total spend</p>
            </div>
          </div>

          {/* Recommendations */}
          {selectedSegment.recommendations && (
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold mb-4">Recommended Actions</h3>
              <ul className="space-y-2">
                {selectedSegment.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Business Impact */}
          {selectedSegment.business_impact && (
            <div className="border-t mt-6 pt-6">
              <h3 className="text-lg font-semibold mb-2">Business Impact</h3>
              <p className="text-gray-700">{selectedSegment.business_impact}</p>
            </div>
          )}
        </div>
      )}

      {/* All Segments Summary */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">All Segments Overview</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Segment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customers
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Recency
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Frequency
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {segments &&
                Object.entries(segments).map(([name, data]) => (
                  <tr key={name} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div
                          className="w-3 h-3 rounded-full mr-2"
                          style={{ backgroundColor: SEGMENT_COLORS[name] }}
                        ></div>
                        <span className="text-sm font-medium text-gray-900">{name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {data.characteristics?.size || 0} ({data.characteristics?.percentage || 0}%)
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {data.characteristics?.avg_recency?.toFixed(1) || 0} days
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {data.characteristics?.avg_frequency?.toFixed(1) || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      ${data.characteristics?.avg_monetary?.toFixed(2) || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button
                        onClick={() => fetchSegmentDetails(name)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CustomerSegmentDashboard;
