import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Helmet } from 'react-helmet-async';
import {
  Brain,
  TrendingUp,
  BarChart3,
  PieChart,
  Activity,
  AlertCircle,
  Download,
  RefreshCw,
  Calendar
} from 'lucide-react';
import {
  fetchBusinessInsights,
  fetchSalesForecast,
  selectBusinessInsights,
  selectSalesForecast,
  selectMLLoading,
  selectMLError
} from '../../store/mlSlice';

const AnalyticsDashboard = () => {
  const dispatch = useDispatch();
  const businessInsights = useSelector(selectBusinessInsights);
  const salesForecast = useSelector(selectSalesForecast);
  const loading = useSelector(selectMLLoading);
  const error = useSelector(selectMLError);

  const [timeRange, setTimeRange] = useState('30'); // days

  useEffect(() => {
    // In production, fetch real data
    // For now, we'll just show the UI structure
  }, [dispatch, timeRange]);

  const handleRefresh = () => {
    // Refresh analytics data
    console.log('Refreshing analytics data...');
  };

  const handleExport = () => {
    // Export analytics report
    console.log('Exporting analytics report...');
  };

  const StatCard = ({ icon: Icon, title, value, change, changeType, color }) => (
    <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${color} bg-opacity-10`}>
          <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
        </div>
        {change && (
          <div
            className={`flex items-center gap-1 text-sm font-semibold ${
              changeType === 'positive' ? 'text-green-600' : 'text-red-600'
            }`}
          >
            <TrendingUp
              className={`w-4 h-4 ${changeType === 'negative' ? 'rotate-180' : ''}`}
            />
            {change}%
          </div>
        )}
      </div>
      <h3 className="text-gray-600 text-sm mb-1">{title}</h3>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );

  return (
    <>
      <Helmet>
        <title>Analytics Dashboard - Admin</title>
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                  <Brain className="w-8 h-8 text-blue-600" />
                  AI Analytics Dashboard
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  Advanced business intelligence powered by machine learning
                </p>
              </div>
              <div className="flex gap-3">
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="7">Last 7 days</option>
                  <option value="30">Last 30 days</option>
                  <option value="90">Last 90 days</option>
                  <option value="365">Last year</option>
                </select>
                <button
                  onClick={handleRefresh}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Refresh
                </button>
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Export
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={Activity}
              title="Total Revenue"
              value="$125,430"
              change={12.5}
              changeType="positive"
              color="bg-blue-600"
            />
            <StatCard
              icon={TrendingUp}
              title="Avg Order Value"
              value="$87.50"
              change={8.3}
              changeType="positive"
              color="bg-green-600"
            />
            <StatCard
              icon={BarChart3}
              title="Customer LTV"
              value="$2,345"
              change={15.2}
              changeType="positive"
              color="bg-purple-600"
            />
            <StatCard
              icon={AlertCircle}
              title="Churn Risk"
              value="12.3%"
              change={3.2}
              changeType="negative"
              color="bg-orange-600"
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Sales Forecast */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Sales Forecast</h2>
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="text-center">
                  <PieChart className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">
                    Sales forecast chart will be displayed here
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Using ARIMA time series prediction
                  </p>
                </div>
              </div>
              {salesForecast && (
                <div className="mt-4 grid grid-cols-3 gap-4 pt-4 border-t">
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Next Week</p>
                    <p className="text-lg font-bold text-gray-900">
                      ${salesForecast.next_week || '0'}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Next Month</p>
                    <p className="text-lg font-bold text-gray-900">
                      ${salesForecast.next_month || '0'}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Confidence</p>
                    <p className="text-lg font-bold text-green-600">
                      {salesForecast.confidence || '95'}%
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Customer Cohorts */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Cohort Analysis</h2>
                <BarChart3 className="w-5 h-5 text-purple-600" />
              </div>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="text-center">
                  <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600">
                    Customer cohort analysis will be displayed here
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Track customer retention over time
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Business Insights */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Brain className="w-6 h-6 text-blue-600" />
              AI-Generated Insights
            </h2>
            
            {businessInsights && businessInsights.insights ? (
              <div className="space-y-4">
                {businessInsights.insights.map((insight, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600"
                  >
                    <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        {insight.title}
                      </h3>
                      <p className="text-gray-700">{insight.description}</p>
                      {insight.action && (
                        <button className="mt-2 text-sm text-blue-600 font-semibold hover:text-blue-700">
                          {insight.action} →
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Brain className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Generating AI Insights...
                </h3>
                <p className="text-gray-600 mb-6">
                  Our machine learning models are analyzing your data to generate actionable
                  insights
                </p>
                <div className="inline-block">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              </div>
            )}
          </div>

          {/* Model Information */}
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Active ML Models
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="font-semibold text-gray-900">
                    Customer Segmentation
                  </span>
                </div>
                <p className="text-sm text-gray-600">KMeans + Neural Network</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="font-semibold text-gray-900">
                    Recommendation Engine
                  </span>
                </div>
                <p className="text-sm text-gray-600">Collaborative Filtering</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="font-semibold text-gray-900">Sentiment Analysis</span>
                </div>
                <p className="text-sm text-gray-600">NLP Classification</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AnalyticsDashboard;