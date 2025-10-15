import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  HeartIcon, 
  StarIcon, 
  ShareIcon, 
  ShoppingCartIcon,
  MinusIcon,
  PlusIcon,
  TruckIcon,
  ShieldCheckIcon,
  ArrowPathIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid, StarIcon as StarIconSolid } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);

  // Mock product data - in a real app, this would come from an API
  useEffect(() => {
    const mockProduct = {
      id: parseInt(id),
      name: 'iPhone 15 Pro Max',
      description: 'The most advanced iPhone yet, featuring the powerful A17 Pro chip built on 3nm technology. With a stunning titanium design, advanced camera system, and all-day battery life, this is the ultimate iPhone experience.',
      longDescription: `
        <h3>Revolutionary Performance</h3>
        <p>The A17 Pro chip delivers incredible performance and efficiency, making everything you do feel fluid and responsive. From gaming to video editing, the iPhone 15 Pro Max handles it all with ease.</p>
        
        <h3>Pro Camera System</h3>
        <p>Capture stunning photos and videos with the advanced triple-camera system. The 48MP Main camera, 12MP Ultra Wide, and 12MP Telephoto cameras work together to deliver professional-quality results.</p>
        
        <h3>Titanium Design</h3>
        <p>Crafted from premium titanium, the iPhone 15 Pro Max is both durable and lightweight. The precision-milled design feels incredible in your hand.</p>
      `,
      price: 1199,
      salePrice: 1099,
      category: 'electronics',
      subcategory: 'smartphones',
      brand: 'Apple',
      sku: 'APL-IPH15PM-256-NTL',
      images: [
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800',
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
        'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800',
        'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=800'
      ],
      rating: 4.8,
      reviewCount: 1256,
      stock: 25,
      featured: true,
      tags: ['smartphone', 'apple', 'premium', '5G', 'titanium'],
      specifications: [
        { key: 'Display', value: '6.7" Super Retina XDR OLED' },
        { key: 'Chip', value: 'A17 Pro with 6-core GPU' },
        { key: 'Storage', value: '256GB' },
        { key: 'Camera', value: '48MP Main, 12MP Ultra Wide, 12MP Telephoto' },
        { key: 'Video', value: '4K Dolby Vision up to 60 fps' },
        { key: 'Battery', value: 'Up to 29 hours video playback' },
        { key: 'Material', value: 'Titanium with textured matte glass back' },
        { key: 'Water Resistance', value: 'IP68 (6 meters up to 30 minutes)' },
        { key: 'Connectivity', value: '5G, Wi-Fi 6E, Bluetooth 5.3' },
        { key: 'Operating System', value: 'iOS 17' }
      ],
      variants: [
        { name: 'Natural Titanium', color: '#8B7355', available: true },
        { name: 'Blue Titanium', color: '#4A90E2', available: true },
        { name: 'White Titanium', color: '#F5F5F5', available: true },
        { name: 'Black Titanium', color: '#2C2C2C', available: false }
      ],
      shipping: {
        freeShipping: true,
        estimatedDelivery: '2-3 business days',
        returnPolicy: '30-day returns'
      }
    };

    const mockReviews = [
      {
        id: 1,
        user: 'John D.',
        rating: 5,
        date: '2024-10-01',
        comment: 'Absolutely amazing phone! The camera quality is incredible and the titanium design feels premium.',
        verified: true
      },
      {
        id: 2,
        user: 'Sarah M.',
        rating: 5,
        date: '2024-09-28',
        comment: 'Best iPhone yet. The A17 Pro chip makes everything so smooth and fast.',
        verified: true
      },
      {
        id: 3,
        user: 'Mike R.',
        rating: 4,
        date: '2024-09-25',
        comment: 'Great phone overall, but the price is quite high. Worth it for the features though.',
        verified: false
      },
      {
        id: 4,
        user: 'Emily L.',
        rating: 5,
        date: '2024-09-22',
        comment: 'Love the new titanium design and the camera improvements are noticeable.',
        verified: true
      }
    ];

    setTimeout(() => {
      setProduct(mockProduct);
      setReviews(mockReviews);
      setLoading(false);
    }, 1000);
  }, [id]);

  const [selectedVariant, setSelectedVariant] = useState(0);

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    // In a real app, this would add to cart via context or API
    toast.success(`Added ${quantity} item(s) to cart!`);
  };

  const handleWishlistToggle = () => {
    setIsInWishlist(!isInWishlist);
    toast.success(isInWishlist ? 'Removed from wishlist' : 'Added to wishlist');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Product link copied to clipboard!');
    }
  };

  const renderStars = (rating, interactive = false, onRate = null) => {
    return Array.from({ length: 5 }, (_, i) => (
      <button
        key={i}
        onClick={() => interactive && onRate && onRate(i + 1)}
        className={interactive ? 'cursor-pointer hover:scale-110 transition-transform' : ''}
        disabled={!interactive}
      >
        {i < Math.floor(rating) ? (
          <StarIconSolid className="h-5 w-5 text-yellow-400" />
        ) : (
          <StarIcon className="h-5 w-5 text-gray-300" />
        )}
      </button>
    ));
  };

  const handleSubmitReview = () => {
    if (newReview.comment.trim()) {
      const review = {
        id: reviews.length + 1,
        user: 'You',
        rating: newReview.rating,
        date: new Date().toISOString().split('T')[0],
        comment: newReview.comment,
        verified: true
      };
      setReviews([review, ...reviews]);
      setNewReview({ rating: 5, comment: '' });
      setShowReviewForm(false);
      toast.success('Review submitted successfully!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
            <button
              onClick={() => navigate('/products')}
              className="text-blue-600 hover:text-blue-800"
            >
              Back to Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  const discountPercentage = product.salePrice 
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-600 mb-8">
          <button onClick={() => navigate('/')} className="hover:text-blue-600">
            Home
          </button>
          <span className="mx-2">/</span>
          <button onClick={() => navigate('/products')} className="hover:text-blue-600">
            Products
          </button>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="flex space-x-2 overflow-x-auto">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index
                      ? 'border-blue-600'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Title and Rating */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  {renderStars(product.rating)}
                  <span className="text-sm text-gray-600 ml-2">
                    ({product.reviewCount} reviews)
                  </span>
                </div>
                <span className="text-sm text-gray-600">
                  SKU: {product.sku}
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-4">
              {product.salePrice ? (
                <>
                  <span className="text-3xl font-bold text-red-600">
                    ${product.salePrice}
                  </span>
                  <span className="text-xl text-gray-500 line-through">
                    ${product.price}
                  </span>
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded-md text-sm font-semibold">
                    Save {discountPercentage}%
                  </span>
                </>
              ) : (
                <span className="text-3xl font-bold text-gray-900">
                  ${product.price}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>

            {/* Color Variants */}
            {product.variants && (
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Color</h3>
                <div className="flex space-x-3">
                  {product.variants.map((variant, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedVariant(index)}
                      disabled={!variant.available}
                      className={`w-8 h-8 rounded-full border-2 ${
                        selectedVariant === index
                          ? 'border-blue-600 ring-2 ring-blue-200'
                          : 'border-gray-300'
                      } ${
                        !variant.available ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                      }`}
                      style={{ backgroundColor: variant.color }}
                      title={variant.name}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  {product.variants[selectedVariant]?.name}
                </p>
              </div>
            )}

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-900">Quantity:</span>
                <div className="flex items-center border border-gray-300 rounded-md">
                  <button
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <MinusIcon className="h-4 w-4" />
                  </button>
                  <span className="px-4 py-2 border-x border-gray-300">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stock}
                    className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <PlusIcon className="h-4 w-4" />
                  </button>
                </div>
                <span className="text-sm text-gray-600">
                  {product.stock} in stock
                </span>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  <ShoppingCartIcon className="h-5 w-5" />
                  <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
                </button>
                
                <button
                  onClick={handleWishlistToggle}
                  className="p-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200"
                >
                  {isInWishlist ? (
                    <HeartIconSolid className="h-5 w-5 text-red-600" />
                  ) : (
                    <HeartIcon className="h-5 w-5 text-gray-600" />
                  )}
                </button>

                <button
                  onClick={handleShare}
                  className="p-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200"
                >
                  <ShareIcon className="h-5 w-5 text-gray-600" />
                </button>
              </div>
            </div>

            {/* Shipping Info */}
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <div className="flex items-center space-x-3">
                <TruckIcon className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-700">
                  {product.shipping.freeShipping ? 'Free shipping' : 'Shipping calculated at checkout'}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircleIcon className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-700">
                  Estimated delivery: {product.shipping.estimatedDelivery}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <ArrowPathIcon className="h-5 w-5 text-purple-600" />
                <span className="text-sm text-gray-700">
                  {product.shipping.returnPolicy}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="bg-white rounded-lg shadow-md">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {[
                { id: 'description', name: 'Description' },
                { id: 'specifications', name: 'Specifications' },
                { id: 'reviews', name: 'Reviews' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.name}
                  {tab.id === 'reviews' && (
                    <span className="ml-2 text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                      {reviews.length}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'description' && (
              <div
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: product.longDescription }}
              />
            )}

            {activeTab === 'specifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.specifications.map((spec, index) => (
                  <div key={index} className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-medium text-gray-700">{spec.key}</span>
                    <span className="text-gray-600">{spec.value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {/* Reviews Summary */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">Customer Reviews</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <div className="flex space-x-1">
                        {renderStars(product.rating)}
                      </div>
                      <span className="text-sm text-gray-600">
                        Based on {product.reviewCount} reviews
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowReviewForm(!showReviewForm)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
                  >
                    Write a Review
                  </button>
                </div>

                {/* Review Form */}
                {showReviewForm && (
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h4 className="text-md font-medium text-gray-900 mb-4">Write Your Review</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Rating
                        </label>
                        <div className="flex space-x-1">
                          {renderStars(newReview.rating, true, (rating) => 
                            setNewReview({ ...newReview, rating })
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Comment
                        </label>
                        <textarea
                          rows={4}
                          value={newReview.comment}
                          onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                          placeholder="Share your thoughts about this product..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div className="flex space-x-3">
                        <button
                          onClick={handleSubmitReview}
                          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                        >
                          Submit Review
                        </button>
                        <button
                          onClick={() => setShowReviewForm(false)}
                          className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-50"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Reviews List */}
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center space-x-3">
                          <span className="font-medium text-gray-900">{review.user}</span>
                          {review.verified && (
                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                              Verified Purchase
                            </span>
                          )}
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <div className="flex items-center space-x-1 mb-2">
                        {renderStars(review.rating)}
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;