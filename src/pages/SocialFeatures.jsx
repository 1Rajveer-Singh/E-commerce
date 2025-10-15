import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShareIcon,
  HeartIcon,
  ChatBubbleLeftIcon,
  UserGroupIcon,
  PhotoIcon,
  VideoCameraIcon,
  PlusIcon,
  EllipsisHorizontalIcon,
  BookmarkIcon,
  FlagIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  EyeIcon,
  HandThumbUpIcon,
  HandThumbDownIcon
} from '@heroicons/react/24/outline';
import {
  HeartIcon as HeartSolidIcon,
  BookmarkIcon as BookmarkSolidIcon,
  HandThumbUpIcon as HandThumbUpSolidIcon,
  HandThumbDownIcon as HandThumbDownSolidIcon
} from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';
import { useResponsive, TouchButton, ResponsiveModal } from '../utils/responsive';

const SocialFeatures = () => {
  const [posts, setPosts] = useState([]);
  const [activeTab, setActiveTab] = useState('feed');
  
  // Responsive hook
  const { isMobile, isTablet } = useResponsive();
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPost, setNewPost] = useState({
    content: '',
    images: [],
    products: [],
    type: 'review' // review, recommendation, haul, question
  });

  const tabs = [
    { key: 'feed', label: 'Social Feed', icon: UserGroupIcon },
    { key: 'reviews', label: 'Community Reviews', icon: ChatBubbleLeftIcon },
    { key: 'wishlist', label: 'Shared Wishlists', icon: HeartIcon },
    { key: 'hauls', label: 'Shopping Hauls', icon: PhotoIcon }
  ];

  const mockPosts = [
    {
      id: 'post_001',
      type: 'review',
      user: {
        id: 'user_001',
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100',
        verified: true,
        followers: 1250,
        following: 890
      },
      content: 'Just got my new iPhone 15 Pro and I\'m absolutely loving the camera quality! The night mode is incredible. Perfect upgrade from my iPhone 12.',
      products: [
        {
          id: 'prod_001',
          name: 'iPhone 15 Pro',
          image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=200',
          rating: 5
        }
      ],
      images: [
        'https://images.unsplash.com/photo-1611532736488-79b8c2d77e34?w=400',
        'https://images.unsplash.com/photo-1611532736430-7e5c1a8d1b68?w=400'
      ],
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      likes: 45,
      comments: 12,
      shares: 8,
      isLiked: false,
      isSaved: false,
      tags: ['photography', 'upgrade', 'apple']
    },
    {
      id: 'post_002',
      type: 'haul',
      user: {
        id: 'user_002',
        name: 'Mike Chen',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
        verified: false,
        followers: 523,
        following: 342
      },
      content: 'My gaming setup haul! Finally upgraded my entire battlestation. The new monitor is a game-changer 🎮',
      products: [
        {
          id: 'prod_002',
          name: 'Gaming Monitor 27"',
          image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=200',
          rating: 4
        },
        {
          id: 'prod_003',
          name: 'Mechanical Keyboard',
          image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=200',
          rating: 5
        }
      ],
      images: [
        'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400'
      ],
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      likes: 78,
      comments: 23,
      shares: 15,
      isLiked: true,
      isSaved: true,
      tags: ['gaming', 'setup', 'tech']
    },
    {
      id: 'post_003',
      type: 'recommendation',
      user: {
        id: 'user_003',
        name: 'Emma Davis',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
        verified: true,
        followers: 2100,
        following: 456
      },
      content: 'Best budget headphones under $100! I\'ve tested 5 different pairs and these Sony ones are definitely the winner. Great sound quality and comfort.',
      products: [
        {
          id: 'prod_004',
          name: 'Sony WH-CH720N',
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200',
          rating: 5
        }
      ],
      images: [],
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
      likes: 156,
      comments: 34,
      shares: 42,
      isLiked: false,
      isSaved: false,
      tags: ['budget', 'audio', 'recommendation']
    },
    {
      id: 'post_004',
      type: 'question',
      user: {
        id: 'user_004',
        name: 'Alex Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
        verified: false,
        followers: 189,
        following: 267
      },
      content: 'Need help choosing between MacBook Air M2 and MacBook Pro M3 for college. Mainly for coding and some video editing. Budget is around $1500. Any recommendations?',
      products: [],
      images: [],
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
      likes: 23,
      comments: 89,
      shares: 5,
      isLiked: false,
      isSaved: true,
      tags: ['help', 'laptop', 'student']
    }
  ];

  const mockComments = {
    post_001: [
      {
        id: 'comment_001',
        user: {
          name: 'John Smith',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50'
        },
        content: 'Great photos! The camera quality is really impressive.',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        likes: 3,
        replies: []
      },
      {
        id: 'comment_002',
        user: {
          name: 'Lisa Wang',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50'
        },
        content: 'Been thinking about upgrading from iPhone 12 too. This convinced me!',
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        likes: 5,
        replies: []
      }
    ]
  };

  useEffect(() => {
    setPosts(mockPosts);
  }, []);

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return timestamp.toLocaleDateString();
  };

  const handleLike = (postId) => {
    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1
            }
          : post
      )
    );
  };

  const handleSave = (postId) => {
    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? { ...post, isSaved: !post.isSaved }
          : post
      )
    );
    toast.success('Post saved to collection');
  };

  const handleShare = (post) => {
    if (navigator.share) {
      navigator.share({
        title: `${post.user.name}'s post`,
        text: post.content,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard');
    }
  };

  const handleCreatePost = () => {
    if (!newPost.content.trim()) {
      toast.error('Please add some content to your post');
      return;
    }

    const post = {
      id: `post_${Date.now()}`,
      type: newPost.type,
      user: {
        id: 'current_user',
        name: 'You',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
        verified: false,
        followers: 156,
        following: 89
      },
      content: newPost.content,
      products: newPost.products,
      images: newPost.images,
      timestamp: new Date(),
      likes: 0,
      comments: 0,
      shares: 0,
      isLiked: false,
      isSaved: false,
      tags: []
    };

    setPosts(prev => [post, ...prev]);
    setNewPost({ content: '', images: [], products: [], type: 'review' });
    setShowCreatePost(false);
    toast.success('Post shared successfully!');
  };

  const getPostTypeIcon = (type) => {
    switch (type) {
      case 'review': return ChatBubbleLeftIcon;
      case 'haul': return PhotoIcon;
      case 'recommendation': return HandThumbUpIcon;
      case 'question': return '❓';
      default: return ChatBubbleLeftIcon;
    }
  };

  const getPostTypeColor = (type) => {
    switch (type) {
      case 'review': return 'bg-blue-100 text-blue-800';
      case 'haul': return 'bg-purple-100 text-purple-800';
      case 'recommendation': return 'bg-green-100 text-green-800';
      case 'question': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const CreatePostModal = () => {
    if (!showCreatePost) return null;

    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-96 overflow-y-auto">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Create Post</h2>
              <button
                onClick={() => setShowCreatePost(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
          </div>

          <div className="px-6 py-4 space-y-4">
            {/* Post Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Post Type</label>
              <select
                value={newPost.type}
                onChange={(e) => setNewPost(prev => ({ ...prev, type: e.target.value }))}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              >
                <option value="review">Product Review</option>
                <option value="haul">Shopping Haul</option>
                <option value="recommendation">Recommendation</option>
                <option value="question">Ask Community</option>
              </select>
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
              <textarea
                value={newPost.content}
                onChange={(e) => setNewPost(prev => ({ ...prev, content: e.target.value }))}
                placeholder="Share your thoughts, experience, or ask a question..."
                rows={4}
                className="w-full border border-gray-300 rounded-md px-3 py-2 resize-none"
              />
            </div>

            {/* Add Media Buttons */}
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600">
                <PhotoIcon className="h-5 w-5" />
                <span className="text-sm">Add Photos</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600">
                <VideoCameraIcon className="h-5 w-5" />
                <span className="text-sm">Add Video</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600">
                <PlusIcon className="h-5 w-5" />
                <span className="text-sm">Tag Products</span>
              </button>
            </div>
          </div>

          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowCreatePost(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleCreatePost}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
              >
                Share Post
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const PostCard = ({ post }) => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Post Header */}
      <div className="px-6 py-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <img
              src={post.user.avatar}
              alt={post.user.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-semibold text-gray-900">{post.user.name}</h3>
                {post.user.verified && (
                  <span className="text-blue-500">✓</span>
                )}
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPostTypeColor(post.type)}`}>
                  {post.type}
                </span>
              </div>
              <p className="text-sm text-gray-500">
                {formatTimeAgo(post.timestamp)} • {post.user.followers} followers
              </p>
            </div>
          </div>
          <button className="text-gray-400 hover:text-gray-600">
            <EllipsisHorizontalIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Post Content */}
      <div className="px-6 pb-4">
        <p className="text-gray-900 mb-4">{post.content}</p>

        {/* Tagged Products */}
        {post.products.length > 0 && (
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-700 mb-2">Tagged Products:</p>
            <div className="flex space-x-3 overflow-x-auto pb-2">
              {post.products.map(product => (
                <Link
                  key={product.id}
                  to={`/product/${product.id}`}
                  className="flex-shrink-0 bg-gray-50 rounded-lg p-3 border hover:border-blue-300 transition-colors"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded-md mb-2"
                  />
                  <p className="text-sm font-medium text-gray-900 truncate w-16">{product.name}</p>
                  <div className="flex items-center mt-1">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-xs ${i < product.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Post Images */}
        {post.images.length > 0 && (
          <div className="mb-4">
            <div className={`grid gap-2 ${
              post.images.length === 1 ? 'grid-cols-1' :
              post.images.length === 2 ? 'grid-cols-2' :
              'grid-cols-2'
            }`}>
              {post.images.slice(0, 4).map((image, index) => (
                <div
                  key={index}
                  className={`relative overflow-hidden rounded-lg ${
                    post.images.length === 3 && index === 0 ? 'col-span-2' : ''
                  }`}
                >
                  <img
                    src={image}
                    alt={`Post image ${index + 1}`}
                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-200 cursor-pointer"
                  />
                  {post.images.length > 4 && index === 3 && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <span className="text-white text-lg font-semibold">
                        +{post.images.length - 4} more
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map(tag => (
              <span
                key={tag}
                className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full hover:bg-blue-200 cursor-pointer"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Post Actions */}
      <div className="px-6 py-3 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <button
              onClick={() => handleLike(post.id)}
              className={`flex items-center space-x-2 ${
                post.isLiked ? 'text-red-500' : 'text-gray-600 hover:text-red-500'
              }`}
            >
              {post.isLiked ? (
                <HeartSolidIcon className="h-5 w-5" />
              ) : (
                <HeartIcon className="h-5 w-5" />
              )}
              <span className="text-sm">{post.likes}</span>
            </button>

            <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-500">
              <ChatBubbleLeftIcon className="h-5 w-5" />
              <span className="text-sm">{post.comments}</span>
            </button>

            <button
              onClick={() => handleShare(post)}
              className="flex items-center space-x-2 text-gray-600 hover:text-green-500"
            >
              <ShareIcon className="h-5 w-5" />
              <span className="text-sm">{post.shares}</span>
            </button>
          </div>

          <button
            onClick={() => handleSave(post.id)}
            className={`${
              post.isSaved ? 'text-blue-500' : 'text-gray-600 hover:text-blue-500'
            }`}
          >
            {post.isSaved ? (
              <BookmarkSolidIcon className="h-5 w-5" />
            ) : (
              <BookmarkIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Comments Preview */}
      {post.comments > 0 && mockComments[post.id] && (
        <div className="px-6 py-3 border-t border-gray-100 bg-gray-50">
          <div className="space-y-3">
            {mockComments[post.id].slice(0, 2).map(comment => (
              <div key={comment.id} className="flex items-start space-x-3">
                <img
                  src={comment.user.avatar}
                  alt={comment.user.name}
                  className="w-6 h-6 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-medium text-gray-900">{comment.user.name}</span>{' '}
                    <span className="text-gray-700">{comment.content}</span>
                  </p>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className="text-xs text-gray-500">{formatTimeAgo(comment.timestamp)}</span>
                    <button className="text-xs text-gray-500 hover:text-blue-600">
                      {comment.likes} likes
                    </button>
                    <button className="text-xs text-gray-500 hover:text-blue-600">Reply</button>
                  </div>
                </div>
              </div>
            ))}
            {post.comments > 2 && (
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                View all {post.comments} comments
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Social Community</h1>
          <p className="text-gray-600 mt-2">Connect with fellow shoppers and share your experiences</p>
        </div>
        <button
          onClick={() => setShowCreatePost(true)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Create Post</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.key
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      {/* Create Post Modal */}
      <CreatePostModal />

      {/* Load More */}
      <div className="text-center mt-8">
        <button className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors">
          Load More Posts
        </button>
      </div>
    </div>
  );
};

export default SocialFeatures;