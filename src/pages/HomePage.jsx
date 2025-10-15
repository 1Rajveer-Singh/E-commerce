import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
// Import individual UI components
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import ProductCard from '../components/ui/ProductCard';
import FlashDealCard from '../components/ui/FlashDealCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Footer from '../components/layout/Footer';
import { formatCurrency } from '../lib/utils';
import { useResponsive } from '../utils/responsive';
import { addToCart, addToLocalCart } from '../store/slices/cartSlice';
import { toggleWishlist } from '../store/slices/wishlistSlice';
import toast from 'react-hot-toast';

const HomePage = () => {
  const dispatch = useDispatch();
  const { isLoading: cartLoading } = useSelector((state) => state.cart);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Mock hero slides data
  const heroSlides = [
    {
      id: 1,
      title: "iPhone 15 Pro Max",
      subtitle: "Titanium. So strong. So light. So Pro.",
      description: "The ultimate iPhone experience with revolutionary camera system",
      image: "https://images.unsplash.com/photo-1696446700936-3c6b424b4cec?w=800",
      cta: "Shop iPhone",
      price: "From ₹99,900",
      badge: "New Release"
    },
    {
      id: 2,
      title: "MacBook Pro M3",
      subtitle: "Mind-blowing. Head-turning.",
      description: "Supercharged by M3 Pro and M3 Max chips for unprecedented performance",
      image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
      cta: "Discover Mac",
      price: "From ₹1,66,200",
      badge: "Pro Performance"
    },
    {
      id: 3,
      title: "Gaming Setup",
      subtitle: "Level up your game",
      description: "Premium gaming accessories and peripherals for ultimate performance",
      image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800",
      cta: "Shop Gaming",
      price: "Complete Setup",
      badge: "Gaming Elite"
    }
  ];

  // Trust signals data
  const trustSignals = [
    { icon: "🚚", title: "Free Shipping", description: "On orders over ₹4,000" },
    { icon: "🔒", title: "Secure Payment", description: "100% protected transactions" },
    { icon: "↩️", title: "Easy Returns", description: "30-day return policy" },
    { icon: "🎧", title: "24/7 Support", description: "Expert customer service" },
  ];

  // Generate flash deals with real countdown timers
  const generateFlashDeals = () => {
    const now = new Date().getTime();
    return [
      { 
        id: 'flash-1',
        _id: 'flash-1',
        name: "Sony WH-1000XM4 Wireless Headphones", 
        originalPrice: 29100, 
        salePrice: 23300,
        endTime: now + (2 * 60 * 60 * 1000) + (45 * 60 * 1000), // 2h 45m from now
        image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400",
        stock: 7,
        originalStock: 20,
        viewCount: 243,
        purchaseCount: 13,
        category: { name: 'Audio' },
        inStock: true
      },
      { 
        id: 'flash-2',
        _id: 'flash-2',
        name: "iPad Pro 11\" M2 Chip", 
        originalPrice: 74900, 
        salePrice: 62400,
        endTime: now + (5 * 60 * 60 * 1000) + (20 * 60 * 1000), // 5h 20m from now
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400",
        stock: 15,
        originalStock: 25,
        viewCount: 587,
        purchaseCount: 10,
        category: { name: 'Tablets' },
        inStock: true
      },
      { 
        id: 'flash-3',
        _id: 'flash-3',
        name: "Samsung Galaxy Watch 6 Classic", 
        originalPrice: 24950, 
        salePrice: 16620,
        endTime: now + (1 * 60 * 60 * 1000) + (15 * 60 * 1000), // 1h 15m from now
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
        stock: 3,
        originalStock: 12,
        viewCount: 156,
        purchaseCount: 9,
        category: { name: 'Smart Watches' },
        inStock: true
      }
    ];
  };

  const [flashDeals] = useState(generateFlashDeals());

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        // Try to fetch products using proxy
        const productsResponse = await fetch('/api/products');
        if (!productsResponse.ok) {
          throw new Error(`Products API error: ${productsResponse.status}`);
        }
        const productsData = await productsResponse.json();
        
        // Try to fetch categories using proxy
        const categoriesResponse = await fetch('/api/categories');
        if (!categoriesResponse.ok) {
          throw new Error(`Categories API error: ${categoriesResponse.status}`);
        }
        const categoriesData = await categoriesResponse.json();
        
        if (isMounted) {
          // Ensure productsData is always an array
          setProducts(Array.isArray(productsData) ? productsData : productsData?.data || []);
          setCategories(Array.isArray(categoriesData) ? categoriesData : categoriesData?.data || []);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        if (!isMounted) return;
        // Set fallback data if API fails
        setProducts([
          {
            _id: '1',
            name: 'iPhone 15 Pro',
            price: 83100,
            image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400',
            category: 'Smartphones',
            rating: 4.8,
            inStock: true
          },
          {
            _id: '2',
            name: 'MacBook Air M2',
            price: 99700,
            image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
            category: 'Laptops',
            rating: 4.9,
            inStock: true
          },
          {
            _id: '3',
            name: 'AirPods Pro',
            price: 20700,
            image: 'https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=400',
            category: 'Audio',
            rating: 4.7,
            inStock: true
          }
        ]);
        setCategories([
          { _id: '1', name: 'Smartphones', slug: 'smartphones' },
          { _id: '2', name: 'Laptops', slug: 'laptops' },
          { _id: '3', name: 'Audio', slug: 'audio' }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    
    return () => {
      isMounted = false;
    };
  }, []);

  // Auto-rotate hero slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const handleAddToCart = async (product) => {
    try {
      // If product is an ID string, find the actual product
      const productToAdd = typeof product === 'string' 
        ? [...products, ...flashDeals].find(p => p._id === product) 
        : product;
        
      if (!productToAdd) {
        toast.error('Product not found');
        return;
      }
      
      // Check if user is authenticated
      if (isAuthenticated) {
        // Dispatch Redux action to add to cart (API call)
        const resultAction = await dispatch(addToCart({
          productId: productToAdd._id,
          quantity: 1
        }));
        
        if (addToCart.fulfilled.match(resultAction)) {
          toast.success(`${productToAdd.name} added to cart!`);
        } else {
          // If API fails, fallback to local cart
          dispatch(addToLocalCart({ product: productToAdd, quantity: 1 }));
          toast.success(`${productToAdd.name} added to cart!`);
        }
      } else {
        // User not logged in, use local cart
        dispatch(addToLocalCart({ product: productToAdd, quantity: 1 }));
        toast.success(`${productToAdd.name} added to cart!`);
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      // Fallback to local cart on error
      const productToAdd = typeof product === 'string' 
        ? [...products, ...flashDeals].find(p => p._id === product) 
        : product;
      
      if (productToAdd) {
        dispatch(addToLocalCart({ product: productToAdd, quantity: 1 }));
        toast.success(`${productToAdd.name} added to cart!`);
      } else {
        toast.error('Failed to add product to cart');
      }
    }
  };

  const handleAddToWishlist = (product) => {
    try {
      const productToAdd = typeof product === 'string' 
        ? [...products, ...flashDeals].find(p => p._id === product) 
        : product;
        
      if (!productToAdd) {
        toast.error('Product not found');
        return;
      }
      
      dispatch(toggleWishlist(productToAdd));
    } catch (error) {
      console.error('Error managing wishlist:', error);
      toast.error('Failed to update wishlist');
    }
  };

  const handleGrabDeal = async (deal) => {
    try {
      // Special handling for flash deals - add with deal price
      const resultAction = await dispatch(addToCart({
        productId: deal._id,
        quantity: 1,
        specialPrice: deal.salePrice,
        dealType: 'flash'
      }));
      
      if (addToCart.fulfilled.match(resultAction)) {
        toast.success(`🔥 Flash Deal Added! ${deal.name} at special price!`, {
          duration: 4000,
          style: {
            background: '#dc2626',
            color: 'white'
          }
        });
      } else {
        // Fallback to localStorage with special deal pricing
        const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItem = existingCart.find(item => item.productId === deal._id);
        
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          existingCart.push({
            productId: deal._id,
            product: {
              ...deal,
              price: deal.salePrice, // Use deal price
              originalPrice: deal.originalPrice
            },
            quantity: 1,
            dealType: 'flash',
            addedAt: new Date().toISOString()
          });
        }
        
        localStorage.setItem('cart', JSON.stringify(existingCart));
        toast.success(`🔥 Flash Deal Added! ${deal.name}`, {
          duration: 4000,
          style: {
            background: '#dc2626',
            color: 'white'
          }
        });
      }
    } catch (error) {
      console.error('Error adding flash deal to cart:', error);
      toast.error('Failed to grab deal - try again!');
    }
  };

  if (loading) {
    return (
      <>
        <Helmet>
          <title>Elecxo - Premium Electronics Store</title>
          <meta name="description" content="Discover the latest electronics, gadgets, and tech accessories at Elecxo. Shop premium products with fast delivery and excellent customer service." />
        </Helmet>
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <LoadingSpinner />
        </div>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Elecxo - Premium Electronics Store</title>
        <meta name="description" content="Discover the latest electronics, gadgets, and tech accessories at Elecxo. Shop premium products with fast delivery and excellent customer service." />
      </Helmet>
      
      <div className="min-h-screen w-full">
        {/* Navigation is handled by Header component in App.jsx */}

        {/* Hero Section with Carousel - Laptop Optimized */}
        <section className="relative w-full overflow-hidden bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 h-[700px] xl:h-[800px] 2xl:h-[900px]">
          <div className="absolute inset-0">
            {heroSlides.map((slide, index) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-all duration-1000 ${
                  index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                }`}
              >
                <div className="h-full flex items-center max-w-7xl xl:max-w-8xl mx-auto px-12 xl:px-16">
                  <div className="grid grid-cols-2 items-center w-full gap-16 xl:gap-20 2xl:gap-24">
                    {/* Content - Laptop Optimized */}
                    <div className="text-white space-y-8 z-10">
                      <Badge variant="urgency" className="animate-pulse text-lg px-6 py-3">
                        {slide.badge}
                      </Badge>
                      <h1 className="font-bold leading-tight text-gradient text-6xl xl:text-7xl 2xl:text-8xl">
                        {slide.title}
                      </h1>
                      <p className="font-medium opacity-90 text-2xl xl:text-3xl">
                        {slide.subtitle}
                      </p>
                      <p className="text-xl opacity-80 max-w-2xl leading-relaxed">
                        {slide.description}
                      </p>
                      <div className="flex items-center gap-8 pt-4">
                        <Button 
                          variant="accent" 
                          size="xl" 
                          className="shadow-glow px-12 py-4 text-xl"
                        >
                          {slide.cta}
                        </Button>
                        <div className="text-xl">
                          <span className="opacity-80">Starting at </span>
                          <span className="font-bold text-accent text-2xl">{slide.price}</span>
                        </div>
                      </div>
                    </div>

                    {/* Hero Image - Enhanced for Laptop */}
                    <div className="relative">
                      <div className="aspect-square rounded-3xl overflow-hidden bg-white/10 backdrop-blur-sm border border-white/20 shadow-2xl">
                        <img
                          src={slide.image}
                          alt={slide.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      {/* Enhanced Floating Elements */}
                      <div className="absolute -top-6 -right-6 bg-accent text-white px-6 py-3 rounded-full font-semibold shadow-lg animate-bounce-gentle text-lg">
                        {slide.badge}
                      </div>
                      <div className="absolute -bottom-6 -left-6 bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full font-semibold shadow-lg border border-white/30">
                        ✨ Premium Quality
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Slide Indicators - Laptop Enhanced */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 hover:scale-110 ${
                  index === currentSlide ? 'bg-white scale-125 shadow-lg' : 'bg-white/50 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        </section>

        {/* Trust Signals - Laptop Optimized */}
        <section className="bg-white border-b py-12">
          <div className="max-w-7xl mx-auto px-12 xl:px-16">
            <div className="grid grid-cols-4 gap-12">
              {trustSignals.map((signal, index) => (
                <div key={index} className="flex items-center gap-4 group hover:bg-gray-50 p-6 rounded-xl transition-colors duration-300">
                  <div className="text-4xl group-hover:scale-110 transition-transform duration-300">{signal.icon}</div>
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">{signal.title}</h3>
                    <p className="text-gray-600 text-base">{signal.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Flash Deals - Laptop Optimized */}
        <section className="bg-gradient-to-r from-urgency-50 to-warning-50 py-20">
          <div className="max-w-7xl mx-auto px-12 xl:px-16">
            <div className="mb-12 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-gray-900 text-5xl xl:text-6xl">⚡ Flash Deals</h2>
                <p className="text-gray-600 text-xl mt-4">Limited time offers - grab them before they're gone!</p>
              </div>
              <Badge variant="urgency" className="text-xl px-8 py-4 animate-pulse">
                Ends in 24h
              </Badge>
            </div>
            
            <div className="grid grid-cols-3 gap-8 xl:gap-10">
              {flashDeals.map((deal) => (
                <FlashDealCard
                  key={deal.id}
                  deal={deal}
                  onAddToCart={handleAddToCart}
                  onGrabDeal={handleGrabDeal}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Categories - Laptop Optimized */}
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-12 xl:px-16">
            <div className="text-center mb-16">
              <h2 className="font-bold text-gray-900 mb-6 text-5xl xl:text-6xl">Shop by Category</h2>
              <p className="text-gray-600 max-w-3xl mx-auto text-xl leading-relaxed">
                Explore our comprehensive collection of premium electronics and cutting-edge technology
              </p>
            </div>
            
            <div className="grid grid-cols-4 xl:grid-cols-5 gap-8 xl:gap-10">
              {categories.map((category) => (
                <Link 
                  key={category._id}
                  to={`/category/${category.slug || category.name.toLowerCase()}`}
                  className="block"
                >
                  <Card 
                    className="text-center group cursor-pointer h-full hover:shadow-xl transition-all duration-300 hover:scale-105 p-8"
                    hover
                  >
                    <div className="bg-primary-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-100 transition-colors aspect-square">
                      <div className="text-5xl group-hover:scale-110 transition-transform duration-300">
                        {category.icon || '📱'}
                      </div>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-3 text-xl">{category.name}</h3>
                    <p className="text-gray-600 leading-relaxed">{category.description}</p>
                    <div className="mt-4 transition-opacity opacity-0 group-hover:opacity-100">
                      <Button variant="outline" size="md" className="text-lg px-6">
                        Explore →
                      </Button>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products - Laptop Optimized */}
        <section className="bg-gray-50 py-20">
          <div className="max-w-7xl mx-auto px-12 xl:px-16">
            <div className="text-center mb-16">
              <h2 className="font-bold text-gray-900 mb-6 text-5xl xl:text-6xl">Featured Products</h2>
              <p className="text-gray-600 text-xl">
                Handpicked premium electronics for the ultimate tech experience
              </p>
            </div>
            
            <div className="grid grid-cols-4 gap-8 xl:gap-10">
              {(Array.isArray(products) ? products : []).slice(0, 8).map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onWishlistToggle={handleAddToWishlist}
                  onQuickView={(id) => console.log('Quick view:', id)}
                />
              ))}
            </div>
            
            <div className="text-center mt-16">
              <Button variant="outline" size="xl" className="px-12 py-4 text-xl">
                View All Products
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter Section - Laptop Optimized */}
        <section className="bg-gradient-to-br from-primary-900 to-primary-950 text-white relative overflow-hidden py-24">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-accent/20"></div>
          <div className="relative z-10 max-w-6xl mx-auto px-12 xl:px-16">
            <div className="text-center">
              <div className="mb-12">
                <h2 className="font-bold mb-6 text-5xl xl:text-6xl">Stay Ahead of the Tech Curve</h2>
                <p className="opacity-90 text-2xl max-w-4xl mx-auto leading-relaxed">
                  Join 100,000+ tech enthusiasts and get exclusive deals, early access to new products, and expert insights delivered to your inbox.
                </p>
              </div>
              
              <Card className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md border-white/20 p-8">
                <div className="flex flex-row gap-6">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="flex-1 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:ring-2 focus:ring-accent focus:border-transparent px-8 py-6 text-xl"
                  />
                  <Button variant="accent" size="xl" className="whitespace-nowrap px-12 py-6 text-xl">
                    Get Exclusive Access
                  </Button>
                </div>
                <div className="mt-6 flex items-center justify-center gap-8 text-lg opacity-80">
                  <span>✓ Exclusive deals</span>
                  <span>✓ Early access</span>
                  <span>✓ Tech insights</span>
                  <span>✓ No spam, ever</span>
                </div>
              </Card>
            </div>
          </div>
        </section>

        

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default HomePage;