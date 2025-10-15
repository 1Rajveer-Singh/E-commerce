import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Sparkles, TrendingUp, Heart, ShoppingBag } from 'lucide-react';
import {
  fetchTrendingProducts,
  selectTrendingProducts,
  selectMLLoading
} from '../store/mlSlice';

const AIRecommendations = ({ userId, className = '' }) => {
  const dispatch = useDispatch();
  const trendingProducts = useSelector(selectTrendingProducts);
  const loading = useSelector(selectMLLoading);

  useEffect(() => {
    // Fetch trending products - would use real interaction data in production
    const mockInteractions = [];
    dispatch(fetchTrendingProducts({ 
      interactions: mockInteractions, 
      nRecommendations: 6 
    }));
  }, [dispatch]);

  if (loading.recommendations) {
    return (
      <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-6 h-6 text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-900">AI Recommendations</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-200 h-48 rounded-lg mb-3"></div>
              <div className="bg-gray-200 h-4 rounded w-3/4 mb-2"></div>
              <div className="bg-gray-200 h-4 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!trendingProducts?.recommendations || trendingProducts.recommendations.length === 0) {
    return null;
  }

  return (
    <div className={`bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg shadow-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-900">AI Recommendations</h2>
        </div>
        <div className="flex items-center gap-2 text-sm text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
          <TrendingUp className="w-4 h-4" />
          <span>Powered by AI</span>
        </div>
      </div>

      <p className="text-gray-600 mb-6">
        Personalized product recommendations based on advanced machine learning
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trendingProducts.recommendations.map((product) => (
          <Link
            key={product.product_id}
            to={`/product/${product.product_id}`}
            className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
          >
            <div className="relative">
              <img
                src={product.image || 'https://via.placeholder.com/400x300'}
                alt={product.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {product.score && (
                <div className="absolute top-3 right-3 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {Math.round(product.score * 100)}% Match
                </div>
              )}
            </div>

            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors">
                {product.name}
              </h3>
              
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-gray-900">
                    ${product.price?.toFixed(2) || '0.00'}
                  </span>
                  {product.original_price && product.original_price > product.price && (
                    <span className="text-sm text-gray-500 line-through">
                      ${product.original_price.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>

              {product.rating && (
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-sm ${
                          i < Math.round(product.rating)
                            ? 'text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    ({product.review_count || 0})
                  </span>
                </div>
              )}

              {product.reason && (
                <div className="text-xs text-purple-600 bg-purple-50 px-2 py-1 rounded mb-3">
                  {product.reason}
                </div>
              )}

              <div className="flex gap-2">
                <button className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>
                <button className="bg-gray-100 text-gray-700 p-2 rounded-lg hover:bg-gray-200 transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {trendingProducts.algorithm && (
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>
            Recommendations using{' '}
            <span className="font-semibold text-purple-600">
              {trendingProducts.algorithm}
            </span>{' '}
            algorithm
          </p>
        </div>
      )}
    </div>
  );
};

export default AIRecommendations;