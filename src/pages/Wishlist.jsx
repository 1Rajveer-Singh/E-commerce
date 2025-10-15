import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  HeartIcon,
  ShoppingCartIcon,
  TrashIcon,
  EyeIcon,
  ShareIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid, StarIcon } from '@heroicons/react/24/solid';
import toast from 'react-hot-toast';

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItems, setSelectedItems] = useState(new Set());

  // Mock wishlist data - in a real app, this would come from context or API
  useEffect(() => {
    const mockWishlistItems = [
      {
        id: 1,
        name: 'iPhone 15 Pro Max',
        description: 'The most advanced iPhone with titanium design and powerful A17 Pro chip.',
        price: 1199,
        salePrice: 1099,
        category: 'electronics',
        brand: 'Apple',
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
        rating: 4.8,
        reviewCount: 1256,
        stock: 25,
        dateAdded: '2024-10-01',
        available: true
      },
      {
        id: 2,
        name: 'Samsung Galaxy S24 Ultra',
        description: 'Premium Android smartphone with S Pen and advanced camera system.',
        price: 1299,
        category: 'electronics',
        brand: 'Samsung',
        image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400',
        rating: 4.7,
        reviewCount: 892,
        stock: 18,
        dateAdded: '2024-09-28',
        available: true
      },
      {
        id: 3,
        name: 'Sony WH-1000XM5',
        description: 'Industry-leading noise canceling wireless headphones.',
        price: 399,
        salePrice: 299,
        category: 'electronics',
        brand: 'Sony',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
        rating: 4.6,
        reviewCount: 678,
        stock: 35,
        dateAdded: '2024-09-25',
        available: true
      },
      {
        id: 4,
        name: 'MacBook Pro 16"',
        description: 'Powerful laptop with M3 Pro chip for professional workflows.',
        price: 2499,
        salePrice: 2299,
        category: 'electronics',
        brand: 'Apple',
        image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400',
        rating: 4.9,
        reviewCount: 445,
        stock: 0,
        dateAdded: '2024-09-20',
        available: false
      },
      {
        id: 5,
        name: 'Nike Air Max 270',
        description: 'Comfortable running shoes with Max Air unit for superior cushioning.',
        price: 150,
        salePrice: 119,
        category: 'clothing',
        brand: 'Nike',
        image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
        rating: 4.4,
        reviewCount: 234,
        stock: 50,
        dateAdded: '2024-09-15',
        available: true
      }
    ];

    setTimeout(() => {
      setWishlistItems(mockWishlistItems);
      setLoading(false);
    }, 1000);
  }, []);

  const removeFromWishlist = (itemId) => {
    setWishlistItems(items => items.filter(item => item.id !== itemId));
    setSelectedItems(prev => {
      const newSet = new Set(prev);
      newSet.delete(itemId);
      return newSet;
    });
    toast.success('Item removed from wishlist');
  };

  const addToCart = (item) => {
    if (item.stock === 0) {
      toast.error('This item is currently out of stock');
      return;
    }
    // In a real app, this would add to cart via context or API
    toast.success(`Added ${item.name} to cart!`);
  };

  const moveToCart = (item) => {
    if (item.stock === 0) {
      toast.error('This item is currently out of stock');
      return;
    }
    addToCart(item);
    removeFromWishlist(item.id);
    toast.success(`Moved ${item.name} to cart!`);
  };

  const handleSelectItem = (itemId) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(itemId)) {
      newSelected.delete(itemId);
    } else {
      newSelected.add(itemId);
    }
    setSelectedItems(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedItems.size === wishlistItems.length) {
      setSelectedItems(new Set());
    } else {
      setSelectedItems(new Set(wishlistItems.map(item => item.id)));
    }
  };

  const removeSelected = () => {
    setWishlistItems(items => items.filter(item => !selectedItems.has(item.id)));
    setSelectedItems(new Set());
    toast.success(`Removed ${selectedItems.size} item(s) from wishlist`);
  };

  const addSelectedToCart = () => {
    const selectedAvailableItems = wishlistItems.filter(
      item => selectedItems.has(item.id) && item.stock > 0
    );
    
    if (selectedAvailableItems.length === 0) {
      toast.error('No available items selected');
      return;
    }

    // In a real app, this would add multiple items to cart
    toast.success(`Added ${selectedAvailableItems.length} item(s) to cart!`);
  };

  const shareWishlist = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Wishlist',
        text: 'Check out my wishlist!',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Wishlist link copied to clipboard!');
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <StarIcon
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? 'text-yellow-400'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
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

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center">
              <HeartIconSolid className="h-8 w-8 text-red-500 mr-3" />
              My Wishlist
            </h1>
            <p className="text-gray-600">
              {wishlistItems.length} item(s) saved for later
            </p>
          </div>
          
          {wishlistItems.length > 0 && (
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 mt-4 sm:mt-0">
              <button
                onClick={shareWishlist}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition-colors duration-200"
              >
                <ShareIcon className="h-4 w-4" />
                <span>Share Wishlist</span>
              </button>
            </div>
          )}
        </div>

        {wishlistItems.length === 0 ? (
          /* Empty Wishlist State */
          <div className="text-center py-16">
            <HeartIcon className="h-24 w-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Your wishlist is empty
            </h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Start adding items you love to your wishlist. 
              You can save items while browsing and come back to them later.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/products"
                className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
              >
                Browse Products
              </Link>
              <Link
                to="/categories"
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-md hover:bg-gray-50 transition-colors duration-200 font-medium"
              >
                Shop by Category
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Bulk Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={selectedItems.size === wishlistItems.length && wishlistItems.length > 0}
                      onChange={handleSelectAll}
                      className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                    />
                    <span className="ml-2 text-sm text-gray-700">
                      Select All ({selectedItems.size} selected)
                    </span>
                  </label>
                </div>

                {selectedItems.size > 0 && (
                  <div className="flex space-x-3">
                    <button
                      onClick={addSelectedToCart}
                      className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200"
                    >
                      <ShoppingCartIcon className="h-4 w-4" />
                      <span>Add to Cart</span>
                    </button>
                    <button
                      onClick={removeSelected}
                      className="flex items-center space-x-2 border border-red-300 text-red-600 px-4 py-2 rounded-md hover:bg-red-50 transition-colors duration-200"
                    >
                      <TrashIcon className="h-4 w-4" />
                      <span>Remove</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Wishlist Items */}
            <div className="space-y-4">
              {wishlistItems.map((item) => {
                const discountPercentage = item.salePrice 
                  ? Math.round(((item.price - item.salePrice) / item.price) * 100)
                  : 0;

                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="flex">
                      {/* Checkbox */}
                      <div className="flex-shrink-0 mr-4">
                        <input
                          type="checkbox"
                          checked={selectedItems.has(item.id)}
                          onChange={() => handleSelectItem(item.id)}
                          className="mt-2 rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                        />
                      </div>

                      {/* Product Image */}
                      <div className="flex-shrink-0 mr-6">
                        <Link to={`/product/${item.id}`}>
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-24 h-24 object-cover rounded-lg hover:opacity-80 transition-opacity duration-200"
                          />
                        </Link>
                      </div>

                      {/* Product Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row justify-between">
                          <div className="flex-1">
                            <Link
                              to={`/product/${item.id}`}
                              className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-200"
                            >
                              {item.name}
                            </Link>
                            
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                              {item.description}
                            </p>

                            <div className="flex items-center space-x-4 mt-2">
                              <span className="text-sm text-gray-500">
                                Brand: <span className="font-medium text-gray-700">{item.brand}</span>
                              </span>
                              
                              {/* Rating */}
                              <div className="flex items-center space-x-1">
                                <div className="flex space-x-1">
                                  {renderStars(item.rating)}
                                </div>
                                <span className="text-sm text-gray-600">
                                  ({item.reviewCount})
                                </span>
                              </div>
                            </div>

                            <p className="text-xs text-gray-500 mt-2">
                              Added on {formatDate(item.dateAdded)}
                            </p>
                          </div>

                          {/* Price and Actions */}
                          <div className="flex flex-col items-end space-y-3 mt-4 sm:mt-0">
                            {/* Price */}
                            <div className="text-right">
                              {item.salePrice ? (
                                <div className="space-y-1">
                                  <div className="flex items-center space-x-2">
                                    <span className="text-xl font-bold text-red-600">
                                      ${item.salePrice}
                                    </span>
                                    <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs font-semibold">
                                      -{discountPercentage}%
                                    </span>
                                  </div>
                                  <span className="text-sm text-gray-500 line-through">
                                    ${item.price}
                                  </span>
                                </div>
                              ) : (
                                <span className="text-xl font-bold text-gray-900">
                                  ${item.price}
                                </span>
                              )}
                            </div>

                            {/* Stock Status */}
                            <div>
                              {item.stock > 0 ? (
                                <span className="text-sm text-green-600 font-medium">
                                  In Stock ({item.stock} available)
                                </span>
                              ) : (
                                <span className="text-sm text-red-600 font-medium">
                                  Out of Stock
                                </span>
                              )}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex space-x-2">
                              <button
                                onClick={() => addToCart(item)}
                                disabled={item.stock === 0}
                                className="flex items-center space-x-1 bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed text-sm"
                              >
                                <ShoppingCartIcon className="h-4 w-4" />
                                <span>Add to Cart</span>
                              </button>
                              
                              <Link
                                to={`/product/${item.id}`}
                                className="flex items-center justify-center p-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors duration-200"
                              >
                                <EyeIcon className="h-4 w-4 text-gray-600" />
                              </Link>
                              
                              <button
                                onClick={() => removeFromWishlist(item.id)}
                                className="flex items-center justify-center p-2 border border-red-300 rounded-md text-red-600 hover:bg-red-50 transition-colors duration-200"
                              >
                                <TrashIcon className="h-4 w-4" />
                              </button>
                            </div>

                            {/* Quick Actions */}
                            <button
                              onClick={() => moveToCart(item)}
                              disabled={item.stock === 0}
                              className="text-sm text-blue-600 hover:text-blue-800 underline disabled:text-gray-400 disabled:no-underline"
                            >
                              Move to Cart
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Continue Shopping */}
            <div className="mt-12 text-center">
              <Link
                to="/products"
                className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium"
              >
                <span>← Continue Shopping</span>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Wishlist;