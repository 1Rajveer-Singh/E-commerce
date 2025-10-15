import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet } from 'react-helmet-async';
import {
  Users,
  TrendingUp,
  AlertTriangle,
  Award,
  Target,
  Activity,
  PieChart,
  BarChart3,
  RefreshCw,
  Download
} from 'lucide-react';
import {
  fetchSegments,
  analyzeCustomers,
  selectSegments,
  selectSegmentAnalysis,
  selectMLLoading,
  selectMLError
} from '../../store/mlSlice';

const CustomerSegments = () => {
  const dispatch = useDispatch();
  const segments = useSelector(selectSegments);
  const segmentAnalysis = useSelector(selectSegmentAnalysis);
  const loading = useSelector(selectMLLoading);
  const error = useSelector(selectMLError);
  
  const [selectedSegment, setSelectedSegment] = useState(null);
  const [viewMode, setViewMode] = useState('overview'); // overview, details, analysis

  useEffect(() => {
    dispatch(fetchSegments());
  }, [dispatch]);

  const handleRefresh = () => {
    dispatch(fetchSegments());
  };

  const handleAnalyzeCustomers = () => {
    // This would typically fetch real transaction data
    // For now, we'll show a placeholder
    console.log('Analyze customers clicked - requires transaction data');
  };

  const segmentColors = {
    Champions: 'bg-gradient-to-br from-yellow-400 to-orange-500',
    'Loyal Customers': 'bg-gradient-to-br from-blue-400 to-blue-600',
    'Potential Loyalists': 'bg-gradient-to-br from-green-400 to-green-600',
    'At Risk': 'bg-gradient-to-br from-orange-400 to-red-500',
    'Lost Customers': 'bg-gradient-to-br from-gray-400 to-gray-600'
  };

  const segmentIcons = {
    Champions: Award,
    'Loyal Customers': Users,
    'Potential Loyalists': TrendingUp,
    'At Risk': AlertTriangle,
    'Lost Customers': Target
  };

  const getSegmentColor = (name) => {
    return segmentColors[name] || 'bg-gradient-to-br from-purple-400 to-purple-600';
  };

  const getSegmentIcon = (name) => {
    const Icon = segmentIcons[name] || Activity;
    return Icon;
  };

  if (loading.segmentation) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading customer segments...</p>
        </div>
      </div>
    );
  }

  if (error.segmentation) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Error Loading Segments</h2>
          <p className="text-gray-600 mb-6">{error.segmentation}</p>
          <button
            onClick={handleRefresh}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Customer Segments - Admin Dashboard</title>
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Customer Segmentation</h1>
                <p className="mt-1 text-sm text-gray-500">
                  AI-powered customer insights and RFM analysis
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleRefresh}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Refresh
                </button>
                <button
                  onClick={handleAnalyzeCustomers}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <BarChart3 className="w-4 h-4" />
                  Analyze
                </button>
              </div>
            </div>

            {/* View Mode Tabs */}
            <div className="mt-6 flex gap-4 border-b border-gray-200">
              <button
                onClick={() => setViewMode('overview')}
                className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                  viewMode === 'overview'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setViewMode('details')}
                className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                  viewMode === 'details'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Segment Details
              </button>
              <button
                onClick={() => setViewMode('analysis')}
                className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                  viewMode === 'analysis'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                Analysis
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {viewMode === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {segments.length > 0 ? (
                segments.map((segment) => {
                  const Icon = getSegmentIcon(segment.name);
                  return (
                    <div
                      key={segment.name}
                      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                      onClick={() => {
                        setSelectedSegment(segment);
                        setViewMode('details');
                      }}
                    >
                      <div className={`${getSegmentColor(segment.name)} p-6 text-white`}>
                        <div className="flex items-center justify-between mb-4">
                          <Icon className="w-10 h-10" />
                          <div className="text-right">
                            <p className="text-sm opacity-90">Customers</p>
                            <p className="text-3xl font-bold">
                              {segment.count || '0'}
                            </p>
                          </div>
                        </div>
                        <h3 className="text-xl font-bold">{segment.name}</h3>
                      </div>

                      <div className="p-6">
                        <p className="text-gray-600 text-sm mb-4">
                          {segment.description}
                        </p>

                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Avg. Monetary</span>
                            <span className="font-semibold text-gray-900">
                              ${segment.avg_monetary?.toFixed(2) || '0.00'}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Avg. Frequency</span>
                            <span className="font-semibold text-gray-900">
                              {segment.avg_frequency?.toFixed(1) || '0.0'}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Avg. Recency</span>
                            <span className="font-semibold text-gray-900">
                              {segment.avg_recency?.toFixed(0) || '0'} days
                            </span>
                          </div>
                        </div>

                        {segment.recommendations && segment.recommendations.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <p className="text-xs font-semibold text-gray-700 mb-2">
                              Key Action:
                            </p>
                            <p className="text-sm text-gray-600">
                              {segment.recommendations[0]}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="col-span-full text-center py-12">
                  <PieChart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    No Segments Available
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Run customer analysis to generate segments
                  </p>
                  <button
                    onClick={handleAnalyzeCustomers}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Start Analysis
                  </button>
                </div>
              )}
            </div>
          )}

          {viewMode === 'details' && selectedSegment && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  {(() => {
                    const Icon = getSegmentIcon(selectedSegment.name);
                    return <Icon className="w-12 h-12 text-blue-600" />;
                  })()}
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {selectedSegment.name}
                    </h2>
                    <p className="text-gray-600">{selectedSegment.description}</p>
                  </div>
                </div>
                <button
                  onClick={() => setViewMode('overview')}
                  className="text-gray-600 hover:text-gray-900"
                >
                  Back to Overview
                </button>
              </div>

              {/* Detailed Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-blue-50 rounded-lg p-6">
                  <p className="text-sm text-gray-600 mb-1">Total Customers</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {selectedSegment.count || 0}
                  </p>
                </div>
                <div className="bg-green-50 rounded-lg p-6">
                  <p className="text-sm text-gray-600 mb-1">Avg. Monetary Value</p>
                  <p className="text-3xl font-bold text-green-600">
                    ${selectedSegment.avg_monetary?.toFixed(2) || '0.00'}
                  </p>
                </div>
                <div className="bg-purple-50 rounded-lg p-6">
                  <p className="text-sm text-gray-600 mb-1">Avg. Purchase Frequency</p>
                  <p className="text-3xl font-bold text-purple-600">
                    {selectedSegment.avg_frequency?.toFixed(1) || '0.0'}
                  </p>
                </div>
              </div>

              {/* Characteristics */}
              {selectedSegment.characteristics && (
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Segment Characteristics
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(selectedSegment.characteristics).map(([key, value]) => (
                      <div key={key} className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600 capitalize">
                          {key.replace(/_/g, ' ')}
                        </p>
                        <p className="text-lg font-semibold text-gray-900">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommendations */}
              {selectedSegment.recommendations && selectedSegment.recommendations.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Recommended Actions
                  </h3>
                  <ul className="space-y-3">
                    {selectedSegment.recommendations.map((rec, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 bg-blue-50 rounded-lg p-4"
                      >
                        <Target className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <p className="text-gray-700">{rec}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {viewMode === 'analysis' && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Segmentation Analysis
              </h2>
              
              {segmentAnalysis ? (
                <div className="space-y-6">
                  {/* Analysis results would go here */}
                  <p className="text-gray-600">
                    Detailed segmentation analysis will be displayed here after running
                    the analysis.
                  </p>
                </div>
              ) : (
                <div className="text-center py-12">
                  <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    No Analysis Data
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Run a full customer analysis to see detailed insights
                  </p>
                  <button
                    onClick={handleAnalyzeCustomers}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Run Analysis
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CustomerSegments;