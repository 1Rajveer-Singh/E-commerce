import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { 
  Button, 
  Card, 
  Badge, 
  ProductCard,
  Spinner,
  Modal 
} from '../../components/ui';
import { 
  Heart, 
  Share2, 
  ShoppingCart, 
  Trash2, 
  Filter, 
  Grid, 
  List,
  Search,
  Star,
  Plus,
  X,
  Gift,
  Send
} from 'lucide-react';

const WishlistPage = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('dateAdded');
  const [showShareModal, setShowShareModal] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [showCreateList, setShowCreateList] = useState(false);
  
  // Wishlist collections
  const [collections, setCollections] = useState([
    { id: 1, name: 'Default Wishlist', items: 8, isDefault: true },
    { id: 2, name: 'Christmas Gifts', items: 3, isDefault: false },
    { id: 3, name: 'Tech Upgrade', items: 5, isDefault: false }
  ]);
  
  const [activeCollection, setActiveCollection] = useState(1);

  useEffect(() => {
    fetchWishlistItems();
  }, [activeCollection, sortBy]);

  const fetchWishlistItems = async () => {
    setLoading(true);
    try {
      // In real app, fetch from API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock wishlist data
      const mockItems = [
        {
          id: 1,
          product: {
            _id: '1',
            name: 'iPhone 15 Pro Max 256GB',
            price: 1199,
            originalPrice: 1299,
            image: '/images/iphone-15-pro.jpg',
            brand: 'Apple',
            rating: 4.8,
            reviews: 2847,
            inStock: true,
            discount: 8
          },
          dateAdded: '2024-01-15',
          priceAtAdd: 1299,
          priceDropped: true
        },
        {
          id: 2,
          product: {
            _id: '2',
            name: 'MacBook Pro M3 16"',
            price: 2499,
            originalPrice: 2699,
            image: '/images/macbook-pro.jpg',
            brand: 'Apple',
            rating: 4.9,
            reviews: 1654,
            inStock: true,
            discount: 7
          },
          dateAdded: '2024-01-10',
          priceAtAdd: 2499,
          priceDropped: false
        },
        {
          id: 3,
          product: {
            _id: '3',
            name: 'Sony WH-1000XM5 Headphones',
            price: 399,
            originalPrice: 449,
            image: '/images/sony-headphones.jpg',
            brand: 'Sony',
            rating: 4.7,
            reviews: 3921,
            inStock: true,
            discount: 11
          },
          dateAdded: '2024-01-08',
          priceAtAdd: 449,
          priceDropped: true
        },
        {
          id: 4,
          product: {
            _id: '4',
            name: 'iPad Pro 12.9" M2',
            price: 1099,
            originalPrice: 1199,
            image: '/images/ipad-pro.jpg',
            brand: 'Apple',
            rating: 4.6,
            reviews: 892,
            inStock: false,
            discount: 8
          },
          dateAdded: '2024-01-05',
          priceAtAdd: 1199,
          priceDropped: true
        }
      ];
      
      setWishlistItems(mockItems);
    } catch (error) {
      console.error('Error fetching wishlist:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveItem = (itemId) => {
    setWishlistItems(prev => prev.filter(item => item.id !== itemId));
  };

  const handleMoveToCart = (item) => {
    // Add to cart logic
    console.log('Moving to cart:', item.product.name);
    // Optionally remove from wishlist after adding to cart
    // handleRemoveItem(item.id);
  };

  const handleSelectItem = (itemId) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleSelectAll = () => {
    if (selectedItems.length === wishlistItems.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(wishlistItems.map(item => item.id));
    }
  };

  const handleBulkAddToCart = () => {
    const selectedProducts = wishlistItems.filter(item => 
      selectedItems.includes(item.id) && item.product.inStock
    );
    console.log('Adding to cart:', selectedProducts);
    setSelectedItems([]);
  };

  const handleBulkRemove = () => {
    setWishlistItems(prev => prev.filter(item => !selectedItems.includes(item.id)));
    setSelectedItems([]);
  };

  const sortOptions = [
    { value: 'dateAdded', label: 'Date Added' },
    { value: 'priceLow', label: 'Price: Low to High' },
    { value: 'priceHigh', label: 'Price: High to Low' },
    { value: 'name', label: 'Name' },
    { value: 'priceDrops', label: 'Price Drops First' }
  ];

  const activeCollectionData = collections.find(c => c.id === activeCollection);
  const priceDropCount = wishlistItems.filter(item => item.priceDropped).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <Helmet>
        <title>My Wishlist - Elecxo</title>
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
              <p className="text-gray-600 mt-1">
                {wishlistItems.length} items • {priceDropCount} price drops
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowCreateList(true)}
                className="flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                New List
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowShareModal(true)}
                className="flex items-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                Share
              </Button>
            </div>
          </div>

          {/* Price Drop Alert */}
          {priceDropCount > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Gift className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-green-900">
                    Great news! {priceDropCount} items have dropped in price
                  </h3>
                  <p className="text-sm text-green-700">
                    Save more on the products you love. Add them to cart before prices go back up!
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-8">
          {/* Sidebar - Collections */}
          <div className="w-64 flex-shrink-0">
            <Card className="p-4">
              <h3 className="font-semibold text-gray-900 mb-4">My Lists</h3>
              <div className="space-y-2">
                {collections.map(collection => (
                  <button
                    key={collection.id}
                    onClick={() => setActiveCollection(collection.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg text-left transition-colors ${
                      activeCollection === collection.id
                        ? 'bg-primary-50 text-primary border border-primary-200'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div>
                      <p className="font-medium">{collection.name}</p>
                      <p className="text-sm text-gray-600">{collection.items} items</p>
                    </div>
                    {collection.isDefault && (
                      <Badge variant="secondary" size="sm">Default</Badge>
                    )}
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <Card className="p-4 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {/* Select All Checkbox */}
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedItems.length === wishlistItems.length && wishlistItems.length > 0}
                      onChange={handleSelectAll}
                      className="rounded text-primary focus:ring-primary-500"
                    />
                    <span className="text-sm font-medium">
                      {selectedItems.length > 0 ? `${selectedItems.length} selected` : 'Select all'}
                    </span>
                  </label>

                  {/* Bulk Actions */}
                  {selectedItems.length > 0 && (
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        onClick={handleBulkAddToCart}
                        disabled={!wishlistItems.some(item => 
                          selectedItems.includes(item.id) && item.product.inStock
                        )}
                        className="flex items-center gap-2"
                      >
                        <ShoppingCart className="w-4 h-4" />
                        Add to Cart
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleBulkRemove}
                        className="flex items-center gap-2"
                      >
                        <Trash2 className="w-4 h-4" />
                        Remove
                      </Button>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  {/* Sort Dropdown */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    {sortOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        Sort by: {option.label}
                      </option>
                    ))}
                  </select>

                  {/* View Mode Toggle */}
                  <div className="flex items-center bg-gray-100 rounded-lg p-1">
                    <Button
                      variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('grid')}
                      className="flex items-center gap-2 px-3 py-2"
                    >
                      <Grid className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={viewMode === 'list' ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setViewMode('list')}
                      className="flex items-center gap-2 px-3 py-2"
                    >
                      <List className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Wishlist Items */}
            {wishlistItems.length === 0 ? (
              <Card className="p-12 text-center">
                <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Your wishlist is empty</h3>
                <p className="text-gray-600 mb-6">
                  Start adding products you love to keep track of them and get notified when they go on sale.
                </p>
                <Link to="/products">
                  <Button>Start Shopping</Button>
                </Link>
              </Card>
            ) : (
              <div className={
                viewMode === 'grid' 
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                  : "space-y-4"
              }>
                {wishlistItems.map(item => (
                  <div
                    key={item.id}
                    className={`group relative ${viewMode === 'list' ? 'border rounded-lg p-4' : ''}`}
                  >
                    {/* Selection Checkbox */}
                    <div className="absolute top-3 left-3 z-10">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(item.id)}
                        onChange={() => handleSelectItem(item.id)}
                        className="rounded text-primary focus:ring-primary-500 bg-white/80 backdrop-blur-sm"
                      />
                    </div>

                    {/* Price Drop Badge */}
                    {item.priceDropped && (
                      <div className="absolute top-3 right-3 z-10">
                        <Badge variant="success" className="text-xs">
                          Price Drop!
                        </Badge>
                      </div>
                    )}

                    {viewMode === 'grid' ? (
                      <div>
                        <ProductCard
                          product={item.product}
                          viewMode="grid"
                          onQuickView={(productId) => console.log('Quick view:', productId)}
                        />
                        
                        {/* Wishlist Actions */}
                        <div className="mt-3 space-y-2">
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleMoveToCart(item)}
                              disabled={!item.product.inStock}
                              className="flex-1 flex items-center justify-center gap-2"
                            >
                              <ShoppingCart className="w-4 h-4" />
                              {item.product.inStock ? 'Add to Cart' : 'Out of Stock'}
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleRemoveItem(item.id)}
                              className="flex items-center justify-center"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                          
                          {/* Price Information */}
                          <div className="text-xs text-gray-600 text-center">
                            Added {new Date(item.dateAdded).toLocaleDateString()}
                            {item.priceDropped && (
                              <span className="block text-green-600 font-medium">
                                Saved ${(item.priceAtAdd - item.product.price).toFixed(2)}!
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-4">
                        <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 truncate">
                            {item.product.name}
                          </h3>
                          <p className="text-sm text-gray-600">{item.product.brand}</p>
                          <div className="flex items-center gap-1 mt-1">
                            {[1,2,3,4,5].map(star => (
                              <Star 
                                key={star}
                                className={`w-3 h-3 ${
                                  star <= item.product.rating 
                                    ? 'fill-yellow-400 text-yellow-400' 
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                            <span className="text-xs text-gray-600 ml-1">
                              ({item.product.reviews})
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-lg font-bold text-gray-900">
                              ${item.product.price}
                            </span>
                            {item.product.originalPrice && item.product.originalPrice > item.product.price && (
                              <span className="text-sm text-gray-500 line-through">
                                ${item.product.originalPrice}
                              </span>
                            )}
                          </div>
                          
                          <p className="text-xs text-gray-600 mt-1">
                            Added {new Date(item.dateAdded).toLocaleDateString()}
                          </p>
                        </div>
                        
                        <div className="flex flex-col gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleMoveToCart(item)}
                            disabled={!item.product.inStock}
                            className="flex items-center gap-2"
                          >
                            <ShoppingCart className="w-4 h-4" />
                            {item.product.inStock ? 'Add to Cart' : 'Out of Stock'}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleRemoveItem(item.id)}
                            className="flex items-center gap-2"
                          >
                            <Trash2 className="w-4 h-4" />
                            Remove
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Share Modal */}
      <Modal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        title="Share Your Wishlist"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Share your "{activeCollectionData?.name}" with friends and family
          </p>
          
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={`${window.location.origin}/wishlist/shared/${activeCollection}`}
              readOnly
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
            />
            <Button size="sm">Copy Link</Button>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1">
              Share via Email
            </Button>
            <Button variant="outline" className="flex-1">
              Share on Social
            </Button>
          </div>
        </div>
      </Modal>

      {/* Create New List Modal */}
      <Modal
        isOpen={showCreateList}
        onClose={() => setShowCreateList(false)}
        title="Create New Wishlist"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              List Name
            </label>
            <input
              type="text"
              placeholder="Enter list name..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          
          <div>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="rounded text-primary" />
              <span className="text-sm">Make this list public</span>
            </label>
          </div>
          
          <div className="flex gap-2 pt-4">
            <Button className="flex-1">Create List</Button>
            <Button variant="outline" onClick={() => setShowCreateList(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default WishlistPage;