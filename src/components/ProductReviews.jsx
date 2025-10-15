import React, { useState, useEffect } from 'react';
import {
  StarIcon,
  HandThumbUpIcon,
  HandThumbDownIcon,
  FlagIcon,
  PhotoIcon,
  CheckCircleIcon,
  UserCircleIcon,
  FunnelIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';

const ProductReviews = ({ productId, initialReviews = [], allowReview = true }) => {
  const [reviews, setReviews] = useState(initialReviews);
  const [loading, setLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    rating: 0,
    title: '',
    comment: '',
    images: [],
    pros: [],
    cons: [],
    wouldRecommend: null
  });
  const [filterRating, setFilterRating] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredStar, setHoveredStar] = useState(0);

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'highest', label: 'Highest Rated' },
    { value: 'lowest', label: 'Lowest Rated' },
    { value: 'helpful', label: 'Most Helpful' }
  ];

  const ratingFilters = [
    { value: 'all', label: 'All Ratings' },
    { value: '5', label: '5 Stars' },
    { value: '4', label: '4 Stars' },
    { value: '3', label: '3 Stars' },
    { value: '2', label: '2 Stars' },
    { value: '1', label: '1 Star' }
  ];

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockReviews = [
        {
          id: 'review_001',
          userId: 'user_001',
          userName: 'John Smith',
          userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
          rating: 5,
          title: 'Excellent product, exceeded expectations!',
          comment: 'This is hands down the best smartphone I\'ve ever owned. The camera quality is phenomenal, battery life lasts all day, and the build quality feels premium. The display is incredibly sharp and vibrant. Highly recommend to anyone looking for a flagship phone.',
          pros: ['Amazing camera quality', 'Long battery life', 'Premium build', 'Beautiful display'],
          cons: ['Price is a bit high', 'No headphone jack'],
          wouldRecommend: true,
          verified: true,
          helpful: 45,
          notHelpful: 3,
          date: '2024-01-15T10:30:00Z',
          images: [
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300',
            'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300'
          ]
        },
        {
          id: 'review_002',
          userId: 'user_002',
          userName: 'Sarah Johnson',
          userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100',
          rating: 4,
          title: 'Great phone but has some minor issues',
          comment: 'Overall a solid device with great performance. The camera is excellent for photos and the screen is gorgeous. However, I noticed some occasional lag in certain apps and the phone can get quite warm during intensive use.',
          pros: ['Excellent camera', 'Beautiful screen', 'Fast performance'],
          cons: ['Gets warm during use', 'Occasional app lag'],
          wouldRecommend: true,
          verified: true,
          helpful: 32,
          notHelpful: 5,
          date: '2024-01-12T14:20:00Z',
          images: []
        },
        {
          id: 'review_003',
          userId: 'user_003',
          userName: 'Mike Davis',
          userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
          rating: 3,
          title: 'Decent but not worth the premium price',
          comment: 'It\'s a good phone but I expected more for the price point. The battery life is okay but not exceptional. Camera is good but not as revolutionary as advertised. Build quality is solid though.',
          pros: ['Solid build quality', 'Good camera'],
          cons: ['Overpriced', 'Average battery life', 'Not as innovative as expected'],
          wouldRecommend: false,
          verified: true,
          helpful: 18,
          notHelpful: 12,
          date: '2024-01-10T09:15:00Z',
          images: []
        },
        {
          id: 'review_004',
          userId: 'user_004',
          userName: 'Emily Chen',
          userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
          rating: 5,
          title: 'Perfect upgrade from my old phone',
          comment: 'Coming from a 3-year-old phone, this is a massive upgrade. Everything is faster, the camera quality is incredible, and the new features are genuinely useful. The build quality feels premium and I love the new design.',
          pros: ['Huge performance upgrade', 'Amazing camera', 'Premium design', 'Useful new features'],
          cons: ['Learning curve for new features'],
          wouldRecommend: true,
          verified: true,
          helpful: 28,
          notHelpful: 2,
          date: '2024-01-08T16:45:00Z',
          images: ['https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300']
        },
        {
          id: 'review_005',
          userId: 'user_005',
          userName: 'Robert Wilson',
          userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
          rating: 2,
          title: 'Disappointed with battery life',
          comment: 'While the phone looks great and has a nice camera, the battery life is really disappointing. I have to charge it multiple times a day with moderate usage. Also experienced some software bugs that are annoying.',
          pros: ['Nice design', 'Good camera quality'],
          cons: ['Poor battery life', 'Software bugs', 'Expensive'],
          wouldRecommend: false,
          verified: false,
          helpful: 15,
          notHelpful: 8,
          date: '2024-01-05T11:30:00Z',
          images: []
        }
      ];

      setReviews(mockReviews);
    } catch (error) {
      toast.error('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const filteredAndSortedReviews = React.useMemo(() => {
    let filtered = reviews;

    // Filter by rating
    if (filterRating !== 'all') {
      filtered = filtered.filter(review => review.rating === parseInt(filterRating));
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(review =>
        review.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        review.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
        review.userName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort reviews
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'oldest':
          return new Date(a.date) - new Date(b.date);
        case 'highest':
          return b.rating - a.rating;
        case 'lowest':
          return a.rating - b.rating;
        case 'helpful':
          return (b.helpful - b.notHelpful) - (a.helpful - a.notHelpful);
        case 'newest':
        default:
          return new Date(b.date) - new Date(a.date);
      }
    });

    return filtered;
  }, [reviews, filterRating, searchQuery, sortBy]);

  const reviewStats = React.useMemo(() => {
    const totalReviews = reviews.length;
    const averageRating = totalReviews > 0 
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews 
      : 0;
    
    const ratingDistribution = [1, 2, 3, 4, 5].map(rating => ({
      rating,
      count: reviews.filter(review => review.rating === rating).length,
      percentage: totalReviews > 0 
        ? (reviews.filter(review => review.rating === rating).length / totalReviews) * 100 
        : 0
    }));

    const recommendationPercentage = totalReviews > 0
      ? (reviews.filter(review => review.wouldRecommend).length / totalReviews) * 100
      : 0;

    return {
      totalReviews,
      averageRating,
      ratingDistribution,
      recommendationPercentage
    };
  }, [reviews]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    
    if (reviewForm.rating === 0) {
      toast.error('Please select a rating');
      return;
    }
    
    if (!reviewForm.title.trim() || !reviewForm.comment.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newReview = {
        id: `review_${Date.now()}`,
        userId: 'current_user',
        userName: 'You',
        userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
        rating: reviewForm.rating,
        title: reviewForm.title,
        comment: reviewForm.comment,
        pros: reviewForm.pros,
        cons: reviewForm.cons,
        wouldRecommend: reviewForm.wouldRecommend,
        verified: true,
        helpful: 0,
        notHelpful: 0,
        date: new Date().toISOString(),
        images: reviewForm.images
      };
      
      setReviews(prev => [newReview, ...prev]);
      setReviewForm({
        rating: 0,
        title: '',
        comment: '',
        images: [],
        pros: [],
        cons: [],
        wouldRecommend: null
      });
      setShowReviewForm(false);
      
      toast.success('Review submitted successfully!');
    } catch (error) {
      toast.error('Failed to submit review');
    }
  };

  const handleHelpful = async (reviewId, isHelpful) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setReviews(prev => prev.map(review => {
        if (review.id === reviewId) {
          return {
            ...review,
            helpful: isHelpful ? review.helpful + 1 : review.helpful,
            notHelpful: !isHelpful ? review.notHelpful + 1 : review.notHelpful
          };
        }
        return review;
      }));
      
      toast.success('Thank you for your feedback!');
    } catch (error) {
      toast.error('Failed to record feedback');
    }
  };

  const addProCon = (type, value) => {
    if (!value.trim()) return;
    
    setReviewForm(prev => ({
      ...prev,
      [type]: [...prev[type], value.trim()]
    }));
  };

  const removeProCon = (type, index) => {
    setReviewForm(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const renderStars = (rating, interactive = false, onStarClick = null, onStarHover = null) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => interactive && onStarClick && onStarClick(star)}
            onMouseEnter={() => interactive && onStarHover && onStarHover(star)}
            onMouseLeave={() => interactive && onStarHover && onStarHover(0)}
            className={interactive ? 'cursor-pointer' : 'cursor-default'}
            disabled={!interactive}
          >
            <StarSolidIcon
              className={`h-5 w-5 ${
                star <= (interactive ? (hoveredStar || rating) : rating)
                  ? 'text-yellow-400'
                  : 'text-gray-300'
              } transition-colors duration-150`}
            />
          </button>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Review Summary */}
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Overall Rating */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Reviews</h3>
            <div className="flex items-center space-x-4 mb-4">
              <div className="text-4xl font-bold text-gray-900">
                {reviewStats.averageRating.toFixed(1)}
              </div>
              <div>
                <div className="flex items-center space-x-1 mb-1">
                  {renderStars(Math.round(reviewStats.averageRating))}
                </div>
                <p className="text-sm text-gray-600">
                  Based on {reviewStats.totalReviews} review{reviewStats.totalReviews !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <div className="text-sm text-gray-600 mb-4">
              {reviewStats.recommendationPercentage.toFixed(0)}% of customers recommend this product
            </div>
          </div>

          {/* Rating Distribution */}
          <div>
            <h4 className="text-md font-medium text-gray-900 mb-4">Rating Distribution</h4>
            <div className="space-y-2">
              {reviewStats.ratingDistribution.reverse().map((dist) => (
                <div key={dist.rating} className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600 w-8">{dist.rating}★</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${dist.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-8 text-right">{dist.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Write Review Button */}
        {allowReview && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
            >
              Write a Review
            </button>
          </div>
        )}
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Write Your Review</h3>
          
          <form onSubmit={handleSubmitReview} className="space-y-6">
            {/* Rating */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rating *
              </label>
              {renderStars(
                reviewForm.rating,
                true,
                (rating) => setReviewForm(prev => ({ ...prev, rating })),
                setHoveredStar
              )}
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Review Title *
              </label>
              <input
                type="text"
                value={reviewForm.title}
                onChange={(e) => setReviewForm(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Summarize your experience"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Comment */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Detailed Review *
              </label>
              <textarea
                value={reviewForm.comment}
                onChange={(e) => setReviewForm(prev => ({ ...prev, comment: e.target.value }))}
                placeholder="Tell others about your experience with this product"
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Pros and Cons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Pros */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pros (Optional)
                </label>
                <div className="space-y-2">
                  {reviewForm.pros.map((pro, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <span className="flex-1 text-sm text-green-700 bg-green-50 px-2 py-1 rounded">
                        ✓ {pro}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeProCon('pros', index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  <input
                    type="text"
                    placeholder="Add a pro and press Enter"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addProCon('pros', e.target.value);
                        e.target.value = '';
                      }
                    }}
                  />
                </div>
              </div>

              {/* Cons */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cons (Optional)
                </label>
                <div className="space-y-2">
                  {reviewForm.cons.map((con, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <span className="flex-1 text-sm text-red-700 bg-red-50 px-2 py-1 rounded">
                        ✗ {con}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeProCon('cons', index)}
                        className="text-red-600 hover:text-red-700"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  <input
                    type="text"
                    placeholder="Add a con and press Enter"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addProCon('cons', e.target.value);
                        e.target.value = '';
                      }
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Recommendation */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Would you recommend this product?
              </label>
              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="recommend"
                    value="true"
                    checked={reviewForm.wouldRecommend === true}
                    onChange={() => setReviewForm(prev => ({ ...prev, wouldRecommend: true }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">Yes</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="recommend"
                    value="false"
                    checked={reviewForm.wouldRecommend === false}
                    onChange={() => setReviewForm(prev => ({ ...prev, wouldRecommend: false }))}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                  />
                  <span className="ml-2 text-sm text-gray-700">No</span>
                </label>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex items-center space-x-4 pt-4">
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
              >
                Submit Review
              </button>
              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="border border-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-50 transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters and Search */}
      <div className="bg-white rounded-lg p-4 shadow-sm">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 md:space-x-4">
          {/* Search */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search reviews..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-4">
            <select
              value={filterRating}
              onChange={(e) => setFilterRating(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {ratingFilters.map(filter => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {filteredAndSortedReviews.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-sm">
            <p className="text-gray-500">
              {searchQuery ? 'No reviews match your search' : 'No reviews yet'}
            </p>
          </div>
        ) : (
          filteredAndSortedReviews.map((review) => (
            <div key={review.id} className="bg-white rounded-lg p-6 shadow-sm">
              {/* Review Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <img
                    src={review.userAvatar}
                    alt={review.userName}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-gray-900">{review.userName}</h4>
                      {review.verified && (
                        <CheckCircleIcon className="h-4 w-4 text-blue-500" title="Verified Purchase" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{formatDate(review.date)}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-1">
                  {renderStars(review.rating)}
                </div>
              </div>

              {/* Review Content */}
              <div className="mb-4">
                <h5 className="font-semibold text-gray-900 mb-2">{review.title}</h5>
                <p className="text-gray-700 leading-relaxed">{review.comment}</p>
              </div>

              {/* Pros and Cons */}
              {(review.pros.length > 0 || review.cons.length > 0) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  {review.pros.length > 0 && (
                    <div>
                      <h6 className="font-medium text-green-700 mb-2">Pros</h6>
                      <ul className="space-y-1">
                        {review.pros.map((pro, index) => (
                          <li key={index} className="text-sm text-green-700 bg-green-50 px-2 py-1 rounded">
                            ✓ {pro}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {review.cons.length > 0 && (
                    <div>
                      <h6 className="font-medium text-red-700 mb-2">Cons</h6>
                      <ul className="space-y-1">
                        {review.cons.map((con, index) => (
                          <li key={index} className="text-sm text-red-700 bg-red-50 px-2 py-1 rounded">
                            ✗ {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Review Images */}
              {review.images.length > 0 && (
                <div className="mb-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {review.images.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`Review image ${index + 1}`}
                        className="w-full h-24 object-cover rounded-md cursor-pointer hover:opacity-80 transition-opacity"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Recommendation */}
              {review.wouldRecommend !== null && (
                <div className="mb-4">
                  <span className={`text-sm font-medium ${
                    review.wouldRecommend ? 'text-green-700' : 'text-red-700'
                  }`}>
                    {review.wouldRecommend ? '✓ Recommends this product' : '✗ Does not recommend this product'}
                  </span>
                </div>
              )}

              {/* Review Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => handleHelpful(review.id, true)}
                    className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    <HandThumbUpIcon className="h-4 w-4" />
                    <span>Helpful ({review.helpful})</span>
                  </button>
                  
                  <button
                    onClick={() => handleHelpful(review.id, false)}
                    className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    <HandThumbDownIcon className="h-4 w-4" />
                    <span>Not Helpful ({review.notHelpful})</span>
                  </button>
                </div>

                <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800 transition-colors">
                  <FlagIcon className="h-4 w-4" />
                  <span>Report</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProductReviews;