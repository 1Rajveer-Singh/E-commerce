import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MessageCircle, ThumbsUp, ThumbsDown, TrendingUp, BarChart3, Smile, Frown, Meh } from 'lucide-react';
import {
  analyzeReviews,
  selectSentimentAnalysis,
  selectMLLoading
} from '../store/mlSlice';

const SentimentAnalysis = ({ reviews, productId }) => {
  const dispatch = useDispatch();
  const sentimentAnalysis = useSelector(selectSentimentAnalysis);
  const loading = useSelector(selectMLLoading);

  useEffect(() => {
    if (reviews && reviews.length > 0) {
      dispatch(analyzeReviews({ reviews, productId }));
    }
  }, [dispatch, reviews, productId]);

  const getSentimentIcon = (sentiment) => {
    switch (sentiment?.toLowerCase()) {
      case 'positive':
        return <Smile className="w-5 h-5 text-green-600" />;
      case 'negative':
        return <Frown className="w-5 h-5 text-red-600" />;
      default:
        return <Meh className="w-5 h-5 text-gray-600" />;
    }
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment?.toLowerCase()) {
      case 'positive':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'negative':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getSentimentBgColor = (sentiment) => {
    switch (sentiment?.toLowerCase()) {
      case 'positive':
        return 'bg-green-50';
      case 'negative':
        return 'bg-red-50';
      default:
        return 'bg-gray-50';
    }
  };

  if (loading.sentiment) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (!sentimentAnalysis || !sentimentAnalysis.summary) {
    return null;
  }

  const { summary, detailed_analysis } = sentimentAnalysis;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <BarChart3 className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-900">Sentiment Analysis</h2>
        <span className="ml-auto text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          AI-Powered
        </span>
      </div>

      {/* Overall Sentiment Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Positive</span>
            <ThumbsUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-green-600">
            {summary.positive_count || 0}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            {((summary.positive_count / summary.total_reviews) * 100).toFixed(1)}%
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 border-2 border-gray-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Neutral</span>
            <MessageCircle className="w-5 h-5 text-gray-600" />
          </div>
          <p className="text-3xl font-bold text-gray-600">
            {summary.neutral_count || 0}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            {((summary.neutral_count / summary.total_reviews) * 100).toFixed(1)}%
          </p>
        </div>

        <div className="bg-red-50 rounded-lg p-4 border-2 border-red-200">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Negative</span>
            <ThumbsDown className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-3xl font-bold text-red-600">
            {summary.negative_count || 0}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            {((summary.negative_count / summary.total_reviews) * 100).toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Overall Sentiment Score */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-1">Overall Sentiment Score</p>
            <p className="text-3xl font-bold text-gray-900">
              {summary.average_score?.toFixed(2) || '0.00'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600 mb-1">Dominant Sentiment</p>
            <div className="flex items-center gap-2">
              {getSentimentIcon(summary.dominant_sentiment)}
              <span className="text-lg font-semibold capitalize">
                {summary.dominant_sentiment}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Individual Reviews with Sentiment */}
      {detailed_analysis && detailed_analysis.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Individual Review Analysis
          </h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {detailed_analysis.slice(0, 10).map((review, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-2 ${getSentimentBgColor(
                  review.sentiment
                )}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {getSentimentIcon(review.sentiment)}
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold border ${getSentimentColor(
                        review.sentiment
                      )}`}
                    >
                      {review.sentiment}
                    </span>
                    <span className="text-sm text-gray-600">
                      Score: {review.score?.toFixed(2)}
                    </span>
                  </div>
                  {review.confidence && (
                    <span className="text-xs text-gray-500">
                      {(review.confidence * 100).toFixed(0)}% confident
                    </span>
                  )}
                </div>
                <p className="text-gray-700 text-sm">{review.text}</p>
                {review.key_phrases && review.key_phrases.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {review.key_phrases.map((phrase, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-white px-2 py-1 rounded border border-gray-300"
                      >
                        {phrase}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Insights */}
      {summary.insights && summary.insights.length > 0 && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h3 className="font-semibold text-gray-900">Key Insights</h3>
          </div>
          <ul className="space-y-2">
            {summary.insights.map((insight, index) => (
              <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                <span className="text-blue-600 mt-1">•</span>
                <span>{insight}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SentimentAnalysis;