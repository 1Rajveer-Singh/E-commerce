import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Button, 
  Card, 
  Badge, 
  Spinner,
  Avatar,
  Progress,
  Breadcrumb,
  ProductCard
} from '../components/ui';
import { 
  Heart, 
  Share2, 
  Star, 
  StarHalf, 
  Truck, 
  Shield, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight,
  Plus,
  Minus,
  ShoppingCart,
  Eye,
  Camera,
  Play
} from 'lucide-react';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // State management
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [reviews, setReviews] = useState([]);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  const fetchProductDetails = async () => {
    setLoading(true);
    try {
      // In real app, fetch from API
      const response = await fetch(`/api/products/${id}`);
      const data = await response.json();
      setProduct(data);
      
      // Fetch related products
      const relatedResponse = await fetch(`/api/products?category=${data.category}&limit=4&exclude=${id}`);
      const relatedData = await relatedResponse.json();
      setRelatedProducts(relatedData.products || []);
      
    } catch (error) {
      console.error('Error fetching product:', error);
      // Mock data for development
      setProduct({
        _id: id,
        name: 'iPhone 15 Pro Max 256GB',
        price: 1199,
        originalPrice: 1299,
        discount: 8,
        rating: 4.8,
        reviewCount: 2847,
        category: 'smartphones',
        brand: 'Apple',
        inStock: true,
        stockCount: 24,
        isNew: true,
        images: [
          '/images/iphone-15-pro-1.jpg',
          '/images/iphone-15-pro-2.jpg',
          '/images/iphone-15-pro-3.jpg',
          '/images/iphone-15-pro-4.jpg',
          '/images/iphone-15-pro-5.jpg'
        ],
        variants: [
          { id: 'titanium-natural', name: 'Natural Titanium', color: '#8B7355', price: 1199 },
          { id: 'titanium-blue', name: 'Blue Titanium', color: '#4A90E2', price: 1199 },
          { id: 'titanium-white', name: 'White Titanium', color: '#F5F5DC', price: 1199 },
          { id: 'titanium-black', name: 'Black Titanium', color: '#2C2C2C', price: 1199 }
        ],
        description: 'The iPhone 15 Pro Max features a titanium design, A17 Pro chip, and the most advanced camera system ever in an iPhone.',
        specifications: {
          display: '6.7-inch Super Retina XDR display',
          chip: 'A17 Pro chip',
          camera: 'Pro camera system: Main, Ultra Wide, and Telephoto cameras',
          battery: 'Up to 29 hours video playback',
          storage: '256GB',
          connectivity: '5G capable',
          os: 'iOS 17'
        },
        features: [
          'Titanium design',
          'A17 Pro chip',
          'Pro camera system',
          'Action Button',
          '5G connectivity',
          'Face ID',
          'Wireless charging',
          'Water resistant'
        ],
        shipping: {
          freeShipping: true,
          estimatedDays: '2-3 business days',
          express: '1 business day'
        },
        warranty: '1 year limited warranty',
        returnPolicy: '14-day return policy'
      });

      setRelatedProducts([
        {
          _id: '2',
          name: 'iPhone 15 Pro 128GB',
          price: 999,
          image: '/images/iphone-15-pro.jpg',
          rating: 4.7,
          reviews: 1654
        },
        {
          _id: '3',
          name: 'AirPods Pro 2nd Gen',
          price: 249,
          image: '/images/airpods-pro.jpg',
          rating: 4.5,
          reviews: 3921
        },
        {
          _id: '4',
          name: 'iPhone 15 Case',
          price: 49,
          image: '/images/iphone-case.jpg',
          rating: 4.3,
          reviews: 892
        },
        {
          _id: '5',
          name: 'MagSafe Charger',
          price: 39,
          image: '/images/magsafe.jpg',
          rating: 4.4,
          reviews: 1234
        }
      ]);

      setReviews([
        {
          id: 1,
          user: 'John D.',
          avatar: '/avatars/user1.jpg',
          rating: 5,
          date: '2024-01-15',
          verified: true,
          review: 'Amazing phone! The camera quality is incredible and the titanium build feels premium.',
          helpful: 24,
          images: ['/images/review1.jpg']
        },
        {
          id: 2,
          user: 'Sarah M.',
          avatar: '/avatars/user2.jpg',
          rating: 4,
          date: '2024-01-10',
          verified: true,
          review: 'Great performance and battery life. The Action Button is a nice addition.',
          helpful: 18
        },
        {
          id: 3,
          user: 'Mike R.',
          avatar: '/avatars/user3.jpg',
          rating: 5,
          date: '2024-01-08',
          verified: false,
          review: 'Best iPhone yet! The pro cameras are fantastic for photography.',
          helpful: 32
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    console.log('Adding to cart:', {
      productId: product._id,
      variant: selectedVariant,
      quantity
    });
    // Add to cart logic
  };

  const handleBuyNow = () => {
    console.log('Buy now:', {
      productId: product._id,
      variant: selectedVariant,
      quantity
    });
    // Navigate to checkout
    navigate('/checkout');
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />);
    }
    
    if (hasHalfStar) {
      stars.push(<StarHalf key="half" className="w-4 h-4 fill-yellow-400 text-yellow-400" />);
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />);
    }

    return stars;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Product not found</h2>
          <Button onClick={() => navigate('/')}>Go to Homepage</Button>
        </div>
      </div>
    );
  }

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Electronics', href: '/category/electronics' },
    { label: product.category, href: `/category/${product.category}` },
    { label: product.name, href: '#' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <Breadcrumb items={breadcrumbItems} className="mb-6" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square bg-white rounded-lg overflow-hidden shadow-sm group">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover cursor-zoom-in"
                onClick={() => setShowImageModal(true)}
              />
              
              {/* Image Navigation */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedImage(prev => prev === 0 ? product.images.length - 1 : prev - 1)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setSelectedImage(prev => prev === product.images.length - 1 ? 0 : prev + 1)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <Badge variant="success" className="px-2 py-1">NEW</Badge>
                )}
                {product.discount > 0 && (
                  <Badge variant="danger" className="px-2 py-1">-{product.discount}%</Badge>
                )}
              </div>

              {/* Zoom Icon */}
              <div className="absolute top-4 right-4">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowImageModal(true)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Eye className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Thumbnail Images */}
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                    selectedImage === index ? 'border-primary' : 'border-gray-200'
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
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline">{product.brand}</Badge>
                {product.inStock ? (
                  <Badge variant="success">In Stock</Badge>
                ) : (
                  <Badge variant="danger">Out of Stock</Badge>
                )}
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {renderStars(product.rating)}
                </div>
                <span className="text-lg font-semibold">{product.rating}</span>
                <span className="text-gray-600">({product.reviewCount} reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-primary">${product.price}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-xl text-gray-500 line-through">${product.originalPrice}</span>
                )}
                {product.discount > 0 && (
                  <Badge variant="danger" className="text-sm">Save ${product.originalPrice - product.price}</Badge>
                )}
              </div>
            </div>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-3">Color</h3>
                <div className="flex gap-2">
                  {product.variants.map(variant => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant.id)}
                      className={`relative w-12 h-12 rounded-full border-2 ${
                        selectedVariant === variant.id ? 'border-primary' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: variant.color }}
                      title={variant.name}
                    >
                      {selectedVariant === variant.id && (
                        <div className="absolute inset-0 rounded-full border-2 border-white" />
                      )}
                    </button>
                  ))}
                </div>
                {selectedVariant && (
                  <p className="text-sm text-gray-600 mt-2">
                    Selected: {product.variants.find(v => v.id === selectedVariant)?.name}
                  </p>
                )}
              </div>
            )}

            {/* Quantity */}
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Quantity</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="p-2"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="px-4 py-2 text-center min-w-[3rem]">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                    disabled={quantity >= product.stockCount}
                    className="p-2"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <span className="text-sm text-gray-600">
                  {product.stockCount} items available
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="w-full py-3 text-lg"
              >
                Buy Now
              </Button>
              <Button
                variant="outline"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="w-full py-3 text-lg flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </Button>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="flex-1 flex items-center justify-center gap-2"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                  {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
                </Button>
                <Button variant="outline" className="flex items-center justify-center gap-2">
                  <Share2 className="w-5 h-5" />
                  Share
                </Button>
              </div>
            </div>

            {/* Features */}
            <div className="border-t pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 text-sm">
                  <Truck className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium">Free Shipping</p>
                    <p className="text-gray-600">2-3 business days</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Shield className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Warranty</p>
                    <p className="text-gray-600">{product.warranty}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <RotateCcw className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="font-medium">Easy Returns</p>
                    <p className="text-gray-600">{product.returnPolicy}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Card className="mb-12">
          <div className="border-b">
            <div className="flex overflow-x-auto">
              {[
                { id: 'description', label: 'Description' },
                { id: 'specifications', label: 'Specifications' },
                { id: 'reviews', label: `Reviews (${product.reviewCount})` },
                { id: 'shipping', label: 'Shipping & Returns' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 text-sm font-medium whitespace-nowrap border-b-2 ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-gray-700 mb-4">{product.description}</p>
                <h4 className="font-semibold mb-2">Key Features:</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-gray-700">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                    <span className="font-medium text-gray-900 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                    <span className="text-gray-700">{value}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {/* Rating Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gray-900 mb-2">{product.rating}</div>
                    <div className="flex items-center justify-center gap-1 mb-2">
                      {renderStars(product.rating)}
                    </div>
                    <p className="text-gray-600">Based on {product.reviewCount} reviews</p>
                  </div>
                  
                  <div className="space-y-2">
                    {[5, 4, 3, 2, 1].map(stars => (
                      <div key={stars} className="flex items-center gap-3">
                        <span className="text-sm text-gray-600 w-8">{stars} ★</span>
                        <Progress value={stars === 5 ? 75 : stars === 4 ? 20 : 5} className="flex-1" />
                        <span className="text-sm text-gray-600 w-8">
                          {stars === 5 ? '75%' : stars === 4 ? '20%' : '5%'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Individual Reviews */}
                <div className="space-y-6">
                  {reviews.map(review => (
                    <div key={review.id} className="border-b border-gray-100 pb-6 last:border-0">
                      <div className="flex items-start gap-4">
                        <Avatar src={review.avatar} alt={review.user} />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-medium">{review.user}</h4>
                            {review.verified && (
                              <Badge variant="success" size="sm">Verified Purchase</Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex items-center gap-1">
                              {renderStars(review.rating)}
                            </div>
                            <span className="text-sm text-gray-600">{review.date}</span>
                          </div>
                          <p className="text-gray-700 mb-3">{review.review}</p>
                          {review.images && (
                            <div className="flex gap-2 mb-3">
                              {review.images.map((image, index) => (
                                <img
                                  key={index}
                                  src={image}
                                  alt="Review"
                                  className="w-16 h-16 object-cover rounded-lg"
                                />
                              ))}
                            </div>
                          )}
                          <button className="text-sm text-gray-600 hover:text-gray-900">
                            Helpful ({review.helpful})
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3">Shipping Options</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Free Standard Shipping</p>
                        <p className="text-sm text-gray-600">Delivered in {product.shipping.estimatedDays}</p>
                      </div>
                      <span className="font-medium text-green-600">Free</span>
                    </div>
                    <div className="flex justify-between items-center p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">Express Shipping</p>
                        <p className="text-sm text-gray-600">Delivered in {product.shipping.express}</p>
                      </div>
                      <span className="font-medium">$15.99</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Return Policy</h4>
                  <p className="text-gray-700">{product.returnPolicy}</p>
                  <ul className="mt-3 space-y-1 text-sm text-gray-600">
                    <li>• Items must be returned in original condition</li>
                    <li>• Original packaging and accessories must be included</li>
                    <li>• Return shipping is free for defective items</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Related Products */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(relatedProduct => (
              <ProductCard
                key={relatedProduct._id}
                product={relatedProduct}
                viewMode="grid"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;