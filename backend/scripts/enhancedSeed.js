import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Order from '../models/Order.js';
import Review from '../models/Review.js';
import Transaction from '../models/Transaction.js';
import ProductInteraction from '../models/ProductInteraction.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/elecxo_db';

// Utility functions
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min, max) => Math.random() * (max - min) + min;
const randomElement = (arr) => arr[randomInt(0, arr.length - 1)];
const randomDate = (start, end) => new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));

// Generate realistic names
const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth', 
  'David', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica', 'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 
  'Nancy', 'Daniel', 'Lisa', 'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Donald', 'Ashley', 'Steven', 
  'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua', 'Michelle', 'Kevin', 'Dorothy', 'Brian', 'Carol', 'George', 
  'Amanda', 'Edward', 'Melissa', 'Ronald', 'Deborah'];

const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 
  'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 
  'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 
  'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 
  'Campbell', 'Mitchell', 'Carter', 'Roberts'];

const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 
  'Dallas', 'San Jose', 'Austin', 'Jacksonville', 'Fort Worth', 'Columbus', 'Charlotte', 'San Francisco', 'Indianapolis', 
  'Seattle', 'Denver', 'Washington', 'Boston', 'Nashville', 'Detroit', 'Portland', 'Las Vegas', 'Miami', 'Atlanta'];

const states = ['NY', 'CA', 'IL', 'TX', 'AZ', 'PA', 'FL', 'OH', 'NC', 'GA', 'MI', 'TN', 'OR', 'NV', 'MA', 'CO', 'WA'];

// Electronics products data
const productTemplates = [
  // Smartphones (20 products)
  { name: 'iPhone 15 Pro Max', brand: 'Apple', basePrice: 1199, category: 'Smartphones', description: 'Latest flagship iPhone with A17 Pro chip' },
  { name: 'iPhone 15 Pro', brand: 'Apple', basePrice: 999, category: 'Smartphones', description: 'Pro iPhone with titanium design' },
  { name: 'iPhone 15', brand: 'Apple', basePrice: 799, category: 'Smartphones', description: 'Standard iPhone 15 model' },
  { name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', basePrice: 1299, category: 'Smartphones', description: 'Premium Android flagship' },
  { name: 'Samsung Galaxy S24+', brand: 'Samsung', basePrice: 999, category: 'Smartphones', description: 'Large screen Galaxy phone' },
  { name: 'Samsung Galaxy S24', brand: 'Samsung', basePrice: 799, category: 'Smartphones', description: 'Compact flagship phone' },
  { name: 'Google Pixel 8 Pro', brand: 'Google', basePrice: 999, category: 'Smartphones', description: 'AI-powered Pixel phone' },
  { name: 'Google Pixel 8', brand: 'Google', basePrice: 699, category: 'Smartphones', description: 'Mid-range Pixel phone' },
  { name: 'OnePlus 12', brand: 'OnePlus', basePrice: 799, category: 'Smartphones', description: 'Fast charging flagship' },
  { name: 'Xiaomi 14 Pro', brand: 'Xiaomi', basePrice: 899, category: 'Smartphones', description: 'High-end Xiaomi phone' },
  
  // Laptops (20 products)
  { name: 'MacBook Pro 16" M3 Max', brand: 'Apple', basePrice: 3499, category: 'Laptops', description: 'Professional MacBook for creators' },
  { name: 'MacBook Pro 14" M3 Pro', brand: 'Apple', basePrice: 1999, category: 'Laptops', description: 'Compact pro laptop' },
  { name: 'MacBook Air 15" M2', brand: 'Apple', basePrice: 1299, category: 'Laptops', description: 'Large screen Air' },
  { name: 'MacBook Air 13" M2', brand: 'Apple', basePrice: 1099, category: 'Laptops', description: 'Portable ultrabook' },
  { name: 'Dell XPS 15', brand: 'Dell', basePrice: 1699, category: 'Laptops', description: 'Premium Windows laptop' },
  { name: 'HP Spectre x360', brand: 'HP', basePrice: 1499, category: 'Laptops', description: '2-in-1 convertible laptop' },
  { name: 'Lenovo ThinkPad X1 Carbon', brand: 'Lenovo', basePrice: 1799, category: 'Laptops', description: 'Business ultrabook' },
  { name: 'ASUS ROG Zephyrus G14', brand: 'ASUS', basePrice: 1599, category: 'Laptops', description: 'Gaming laptop' },
  { name: 'Microsoft Surface Laptop 5', brand: 'Microsoft', basePrice: 1299, category: 'Laptops', description: 'Windows Surface device' },
  { name: 'Razer Blade 15', brand: 'Razer', basePrice: 2499, category: 'Laptops', description: 'High-end gaming laptop' },
  
  // Tablets (15 products)
  { name: 'iPad Pro 12.9"', brand: 'Apple', basePrice: 1099, category: 'Tablets', description: 'Professional tablet' },
  { name: 'iPad Air', brand: 'Apple', basePrice: 599, category: 'Tablets', description: 'Mid-range iPad' },
  { name: 'iPad Mini', brand: 'Apple', basePrice: 499, category: 'Tablets', description: 'Compact iPad' },
  { name: 'Samsung Galaxy Tab S9 Ultra', brand: 'Samsung', basePrice: 1199, category: 'Tablets', description: 'Premium Android tablet' },
  { name: 'Samsung Galaxy Tab S9', brand: 'Samsung', basePrice: 799, category: 'Tablets', description: 'Standard flagship tablet' },
  { name: 'Microsoft Surface Pro 9', brand: 'Microsoft', basePrice: 999, category: 'Tablets', description: '2-in-1 Windows tablet' },
  
  // Headphones (20 products)
  { name: 'AirPods Pro 2', brand: 'Apple', basePrice: 249, category: 'Audio', description: 'Premium noise-canceling earbuds' },
  { name: 'AirPods Max', brand: 'Apple', basePrice: 549, category: 'Audio', description: 'Over-ear headphones' },
  { name: 'Sony WH-1000XM5', brand: 'Sony', basePrice: 399, category: 'Audio', description: 'Best noise cancellation' },
  { name: 'Bose QuietComfort 45', brand: 'Bose', basePrice: 329, category: 'Audio', description: 'Comfortable over-ear' },
  { name: 'Samsung Galaxy Buds Pro', brand: 'Samsung', basePrice: 199, category: 'Audio', description: 'Android earbuds' },
  
  // Smartwatches (15 products)
  { name: 'Apple Watch Series 9', brand: 'Apple', basePrice: 399, category: 'Wearables', description: 'Latest Apple Watch' },
  { name: 'Apple Watch Ultra 2', brand: 'Apple', basePrice: 799, category: 'Wearables', description: 'Rugged smartwatch' },
  { name: 'Samsung Galaxy Watch 6', brand: 'Samsung', basePrice: 299, category: 'Wearables', description: 'Android smartwatch' },
  { name: 'Garmin Fenix 7', brand: 'Garmin', basePrice: 699, category: 'Wearables', description: 'Fitness watch' },
  
  // TVs (10 products)
  { name: 'Samsung 65" QLED 4K', brand: 'Samsung', basePrice: 1299, category: 'TVs', description: 'Quantum dot TV' },
  { name: 'LG 55" OLED C3', brand: 'LG', basePrice: 1599, category: 'TVs', description: 'OLED display' },
  { name: 'Sony 65" Bravia XR', brand: 'Sony', basePrice: 1899, category: 'TVs', description: 'Premium TV' },
  
  // Cameras (10 products)
  { name: 'Sony A7 IV', brand: 'Sony', basePrice: 2499, category: 'Cameras', description: 'Full-frame mirrorless' },
  { name: 'Canon EOS R6', brand: 'Canon', basePrice: 2399, category: 'Cameras', description: 'Professional camera' },
  { name: 'Nikon Z6 III', brand: 'Nikon', basePrice: 2199, category: 'Cameras', description: 'Hybrid camera' },
  
  // Gaming (10 products)
  { name: 'PlayStation 5', brand: 'Sony', basePrice: 499, category: 'Gaming', description: 'Next-gen console' },
  { name: 'Xbox Series X', brand: 'Microsoft', basePrice: 499, category: 'Gaming', description: 'Powerful console' },
  { name: 'Nintendo Switch OLED', brand: 'Nintendo', basePrice: 349, category: 'Gaming', description: 'Hybrid console' },
];

const seedDatabase = async () => {
  try {
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI, {
      authSource: 'admin'
    });
    console.log('✅ Connected to MongoDB');

    // Clear existing data (skip if authentication fails)
    console.log('🗑️  Clearing existing data...');
    try {
      await Promise.all([
        User.deleteMany({}),
        Product.deleteMany({}),
        Category.deleteMany({}),
        Order.deleteMany({}),
        Review.deleteMany({}),
        Transaction.deleteMany({}),
        ProductInteraction.deleteMany({})
      ]);
      console.log('✅ Existing data cleared');
    } catch (clearError) {
      console.log('⚠️  Could not clear existing data (maybe empty database). Continuing...');
    }

    // Create Categories
    console.log('📁 Creating categories...');
    const categoryData = [
      { name: 'Smartphones', slug: 'smartphones', description: 'Latest smartphones and mobile devices' },
      { name: 'Laptops', slug: 'laptops', description: 'Laptops and notebooks for work and gaming' },
      { name: 'Tablets', slug: 'tablets', description: 'Tablets and iPad devices' },
      { name: 'Audio', slug: 'audio', description: 'Headphones, earbuds, and speakers' },
      { name: 'Wearables', slug: 'wearables', description: 'Smartwatches and fitness trackers' },
      { name: 'TVs', slug: 'tvs', description: 'Smart TVs and displays' },
      { name: 'Cameras', slug: 'cameras', description: 'Digital cameras and accessories' },
      { name: 'Gaming', slug: 'gaming', description: 'Gaming consoles and accessories' }
    ];
    const categories = await Category.insertMany(categoryData);
    const categoryMap = {};
    categories.forEach(cat => {
      categoryMap[cat.name] = cat._id;
    });
    console.log(`✅ Created ${categories.length} categories`);

    // Create Users (1000 customers + 5 admins)
    console.log('👥 Creating users...');
    const users = [];
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    // Admin users
    for (let i = 0; i < 5; i++) {
      users.push({
        firstName: randomElement(firstNames),
        lastName: randomElement(lastNames),
        email: `admin${i + 1}@elecxo.com`,
        password: hashedPassword,
        role: 'admin',
        isEmailVerified: true,
        phone: `+1${randomInt(2000000000, 9999999999)}`,
        addresses: [{
          type: 'home',
          street: `${randomInt(100, 9999)} Main St`,
          city: randomElement(cities),
          state: randomElement(states),
          zipCode: `${randomInt(10000, 99999)}`,
          country: 'United States',
          isDefault: true
        }]
      });
    }
    
    // Regular customers (1000)
    for (let i = 0; i < 1000; i++) {
      const firstName = randomElement(firstNames);
      const lastName = randomElement(lastNames);
      users.push({
        firstName,
        lastName,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
        password: hashedPassword,
        role: 'customer',
        isEmailVerified: true,
        phone: `+1${randomInt(2000000000, 9999999999)}`,
        addresses: [{
          type: randomElement(['home', 'work']),
          street: `${randomInt(100, 9999)} ${randomElement(['Main', 'Oak', 'Maple', 'Pine', 'Cedar'])} ${randomElement(['St', 'Ave', 'Blvd', 'Dr'])}`,
          city: randomElement(cities),
          state: randomElement(states),
          zipCode: `${randomInt(10000, 99999)}`,
          country: 'United States',
          isDefault: true
        }]
      });
    }
    
    const createdUsers = await User.insertMany(users);
    console.log(`✅ Created ${createdUsers.length} users (${createdUsers.filter(u => u.role === 'admin').length} admins, ${createdUsers.filter(u => u.role === 'customer').length} customers)`);

    // Create Products (100 products)
    console.log('📦 Creating products...');
    const products = [];
    productTemplates.forEach(template => {
      const category = categoryMap[template.category];
      const pricVariation = randomFloat(0.9, 1.1);
      const basePrice = template.basePrice * priceVariation;
      
      products.push({
        name: template.name,
        brand: template.brand,
        description: template.description,
        price: Math.round(basePrice * 100) / 100,
        category: category,
        stock: randomInt(10, 500),
        images: [
          `https://images.unsplash.com/photo-${randomInt(1500000000000, 1700000000000)}?w=800`,
          `https://images.unsplash.com/photo-${randomInt(1500000000000, 1700000000000)}?w=800`
        ],
        rating: randomFloat(3.5, 5.0),
        numReviews: randomInt(10, 500),
        isFeatured: Math.random() > 0.8,
        specifications: {
          [`spec_${randomInt(1, 100)}`]: `Value ${randomInt(1, 100)}`
        },
        tags: [template.brand, template.category]
      });
    });
    
    const createdProducts = await Product.insertMany(products);
    console.log(`✅ Created ${createdProducts.length} products`);

    // Create Transactions and Orders (4000 transactions)
    console.log('💳 Creating transactions and orders...');
    const transactions = [];
    const orders = [];
    const reviews = [];
    const interactions = [];
    
    const startDate = new Date('2023-01-01');
    const endDate = new Date();
    const customers = createdUsers.filter(u => u.role === 'customer');
    
    for (let i = 0; i < 4000; i++) {
      const customer = randomElement(customers);
      const numItems = randomInt(1, 5);
      const transactionDate = randomDate(startDate, endDate);
      const orderItems = [];
      let totalAmount = 0;
      
      // Select random products for this order
      const selectedProducts = [];
      for (let j = 0; j < numItems; j++) {
        const product = randomElement(createdProducts);
        const quantity = randomInt(1, 3);
        const price = product.price;
        
        orderItems.push({
          product: product._id,
          name: product.name,
          quantity,
          price,
          image: product.images[0],
          category: product.category,
          brand: product.brand,
          sku: `SKU-${product._id.toString().slice(-8).toUpperCase()}`
        });
        
        selectedProducts.push(product._id);
        totalAmount += price * quantity;
      }
      
      const shippingCost = totalAmount > 100 ? 0 : 9.99;
      const taxAmount = totalAmount * 0.08;
      const finalTotal = totalAmount + shippingCost + taxAmount;
      
      // Create Order
      const order = {
        user: customer._id,
        orderItems,
        shippingAddress: customer.addresses[0],
        paymentMethod: randomElement(['credit_card', 'debit_card', 'paypal', 'stripe']),
        taxAmount,
        shippingCost,
        totalAmount: finalTotal,
        orderStatus: randomElement(['delivered', 'delivered', 'delivered', 'shipped', 'processing']), // Mostly delivered
        isPaid: true,
        paidAt: transactionDate,
        isDelivered: Math.random() > 0.2,
        deliveredAt: Math.random() > 0.2 ? new Date(transactionDate.getTime() + randomInt(2, 7) * 24 * 60 * 60 * 1000) : null,
        deviceType: randomElement(['mobile', 'desktop', 'tablet']),
        sourceChannel: randomElement(['organic', 'paid_ads', 'social_media', 'email', 'direct']),
        createdAt: transactionDate,
        updatedAt: transactionDate
      };
      orders.push(order);
      
      // Create Transaction for ML
      transactions.push({
        customerId: customer._id,
        orderId: null, // Will update after order creation
        transactionDate,
        amount: finalTotal,
        itemsPurchased: numItems,
        productIds: selectedProducts,
        paymentMethod: order.paymentMethod,
        paymentStatus: 'completed',
        location: {
          city: customer.addresses[0].city,
          state: customer.addresses[0].state,
          country: customer.addresses[0].country
        },
        device: order.deviceType,
        channel: 'website',
        createdAt: transactionDate,
        updatedAt: transactionDate
      });
      
      // Create product interactions
      selectedProducts.forEach(productId => {
        // View interaction
        interactions.push({
          user: customer._id,
          product: productId,
          interactionType: 'view',
          sessionId: `session_${i}_${randomInt(1000, 9999)}`,
          duration: randomInt(10, 300),
          deviceType: order.deviceType,
          createdAt: new Date(transactionDate.getTime() - randomInt(1, 60) * 60 * 1000)
        });
        
        // Add to cart interaction
        interactions.push({
          user: customer._id,
          product: productId,
          interactionType: 'add_to_cart',
          sessionId: `session_${i}_${randomInt(1000, 9999)}`,
          deviceType: order.deviceType,
          createdAt: new Date(transactionDate.getTime() - randomInt(1, 30) * 60 * 1000)
        });
        
        // Purchase interaction
        interactions.push({
          user: customer._id,
          product: productId,
          interactionType: 'purchase',
          sessionId: `session_${i}_${randomInt(1000, 9999)}`,
          deviceType: order.deviceType,
          createdAt: transactionDate
        });
      });
      
      // Create reviews (20% chance per product)
      if (order.isDelivered && Math.random() < 0.2) {
        const reviewProduct = randomElement(selectedProducts);
        const rating = randomInt(1, 5);
        const sentimentScore = (rating - 3) / 2; // Convert rating to sentiment (-1 to 1)
        
        reviews.push({
          product: reviewProduct,
          user: customer._id,
          rating,
          title: `${rating >= 4 ? 'Great' : rating >= 3 ? 'Good' : 'Disappointing'} Product`,
          comment: rating >= 4 
            ? 'Really happy with this purchase. Works perfectly and arrived quickly!'
            : rating >= 3
            ? 'Product is decent. Does what it\'s supposed to do.'
            : 'Not satisfied with the quality. Expected better.',
          sentimentScore,
          sentimentLabel: rating >= 4 ? 'positive' : rating >= 3 ? 'neutral' : 'negative',
          isVerifiedPurchase: true,
          helpfulCount: randomInt(0, 50),
          deviceType: order.deviceType,
          createdAt: new Date(transactionDate.getTime() + randomInt(1, 14) * 24 * 60 * 60 * 1000)
        });
      }
      
      if ((i + 1) % 500 === 0) {
        console.log(`   Progress: ${i + 1}/4000 transactions...`);
      }
    }
    
    // Insert orders first to get IDs
    const createdOrders = await Order.insertMany(orders);
    console.log(`✅ Created ${createdOrders.length} orders`);
    
    // Update transactions with order IDs
    transactions.forEach((transaction, index) => {
      transaction.orderId = createdOrders[index]._id;
    });
    
    const createdTransactions = await Transaction.insertMany(transactions);
    console.log(`✅ Created ${createdTransactions.length} transactions`);
    
    // Insert interactions
    const createdInteractions = await ProductInteraction.insertMany(interactions);
    console.log(`✅ Created ${createdInteractions.length} product interactions`);
    
    // Insert reviews
    if (reviews.length > 0) {
      const createdReviews = await Review.insertMany(reviews);
      console.log(`✅ Created ${createdReviews.length} reviews`);
    }

    // Create additional wishlist interactions (500)
    console.log('❤️  Creating wishlist interactions...');
    const wishlistInteractions = [];
    for (let i = 0; i < 500; i++) {
      wishlistInteractions.push({
        user: randomElement(customers)._id,
        product: randomElement(createdProducts)._id,
        interactionType: 'wishlist',
        deviceType: randomElement(['mobile', 'desktop', 'tablet']),
        createdAt: randomDate(startDate, endDate)
      });
    }
    await ProductInteraction.insertMany(wishlistInteractions);
    console.log(`✅ Created ${wishlistInteractions.length} wishlist interactions`);

    // Summary
    console.log('\n🎉 Database seeded successfully!');
    console.log('═'.repeat(50));
    console.log('📊 Summary:');
    console.log(`   Users: ${createdUsers.length} (${createdUsers.filter(u => u.role === 'admin').length} admins, ${createdUsers.filter(u => u.role === 'customer').length} customers)`);
    console.log(`   Categories: ${categories.length}`);
    console.log(`   Products: ${createdProducts.length}`);
    console.log(`   Orders: ${createdOrders.length}`);
    console.log(`   Transactions: ${createdTransactions.length}`);
    console.log(`   Product Interactions: ${createdInteractions.length + wishlistInteractions.length}`);
    console.log(`   Reviews: ${reviews.length}`);
    console.log('═'.repeat(50));
    console.log('\n✅ Total Records:', 
      createdUsers.length + categories.length + createdProducts.length + 
      createdOrders.length + createdTransactions.length + 
      createdInteractions.length + wishlistInteractions.length + reviews.length
    );
    console.log('\n🔐 Demo Admin Credentials:');
    console.log('   Email: admin1@elecxo.com');
    console.log('   Password: password123');
    console.log('\n👤 Demo Customer Credentials:');
    console.log(`   Email: ${createdUsers.find(u => u.role === 'customer')?.email}`);
    console.log('   Password: password123');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    await mongoose.disconnect();
    console.log('\n👋 Disconnected from MongoDB');
  }
};

// Run the seed
seedDatabase();
