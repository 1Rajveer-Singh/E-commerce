import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Transaction from '../models/Transaction.js';
import Review from '../models/Review.js';
import ProductInteraction from '../models/ProductInteraction.js';

dotenv.config();

// Simple connection without authentication
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/elecxo_db', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

// Utility functions
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min, max) => Math.random() * (max - min) + min;
const randomElement = (arr) => arr[randomInt(0, arr.length - 1)];
const randomDate = (start, end) => new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));

// Sample data
const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego'];
const states = ['NY', 'CA', 'IL', 'TX', 'AZ', 'PA', 'FL', 'OH'];

const categories = [
  { name: 'Smartphones', slug: 'smartphones', description: 'Latest smartphones and mobile devices' },
  { name: 'Laptops', slug: 'laptops', description: 'Laptops and notebooks' },
  { name: 'Tablets', slug: 'tablets', description: 'Tablets and iPad devices' },
  { name: 'Audio', slug: 'audio', description: 'Headphones and speakers' },
  { name: 'Wearables', slug: 'wearables', description: 'Smartwatches' },
];

const products = [
  { name: 'iPhone 15 Pro Max', brand: 'Apple', price: 1199, category: 'Smartphones' },
  { name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', price: 1299, category: 'Smartphones' },
  { name: 'Google Pixel 8 Pro', brand: 'Google', price: 999, category: 'Smartphones' },
  { name: 'MacBook Pro 16"', brand: 'Apple', price: 2499, category: 'Laptops' },
  { name: 'Dell XPS 15', brand: 'Dell', price: 1699, category: 'Laptops' },
  { name: 'iPad Pro 12.9"', brand: 'Apple', price: 1099, category: 'Tablets' },
  { name: 'AirPods Pro 2', brand: 'Apple', price: 249, category: 'Audio' },
  { name: 'Sony WH-1000XM5', brand: 'Sony', price: 399, category: 'Audio' },
  { name: 'Apple Watch Series 9', brand: 'Apple', price: 399, category: 'Wearables' },
];

const quickSeed = async () => {
  try {
    console.log('🚀 Starting Quick Seed...\n');
    
    await connectDB();

    // Check current counts
    const counts = await Promise.all([
      User.countDocuments(),
      Category.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
      Transaction.countDocuments(),
      Review.countDocuments(),
      ProductInteraction.countDocuments(),
    ]);

    console.log('📊 Current Database State:');
    console.log(`   Users: ${counts[0]}`);
    console.log(`   Categories: ${counts[1]}`);
    console.log(`   Products: ${counts[2]}`);
    console.log(`   Orders: ${counts[3]}`);
    console.log(`   Transactions: ${counts[4]}`);
    console.log(`   Reviews: ${counts[5]}`);
    console.log(`   Interactions: ${counts[6]}\n`);

    const hashedPassword = await bcrypt.hash('password123', 10);

    // Create Categories if needed
    if (counts[1] === 0) {
      console.log('📁 Creating categories...');
      const createdCategories = await Category.insertMany(categories);
      console.log(`✅ Created ${createdCategories.length} categories\n`);
    }

    const allCategories = await Category.find();
    const categoryMap = {};
    allCategories.forEach(cat => {
      categoryMap[cat.name] = cat._id;
    });

    // Create Admin if needed
    if (counts[0] === 0) {
      console.log('👤 Creating admin user...');
      await User.create({
        firstName: 'Admin',
        lastName: 'User',
        email: 'admin@elecxo.com',
        password: hashedPassword,
        role: 'admin',
        isEmailVerified: true,
        addresses: [{
          type: 'home',
          street: '123 Admin St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'United States',
          isDefault: true
        }]
      });
      console.log('✅ Admin user created');
      console.log('   Email: admin@elecxo.com');
      console.log('   Password: password123\n');
    }

    // Create 100 Customers
    const targetUsers = 100;
    const currentUsers = counts[0];
    if (currentUsers < targetUsers) {
      console.log(`👥 Creating ${targetUsers - currentUsers} customers...`);
      const users = [];
      for (let i = currentUsers; i < targetUsers; i++) {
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
      await User.insertMany(users);
      console.log(`✅ Created ${users.length} customers\n`);
    }

    // Create Products if needed
    if (counts[2] === 0) {
      console.log('📦 Creating products...');
      const productDocs = products.map(p => ({
        name: p.name,
        brand: p.brand,
        description: `Premium ${p.name} with latest features`,
        price: p.price,
        category: categoryMap[p.category],
        stock: randomInt(50, 500),
        images: [`https://images.unsplash.com/photo-${randomInt(1500000000000, 1700000000000)}?w=800`],
        rating: randomFloat(4.0, 5.0),
        numReviews: randomInt(10, 100),
        isFeatured: Math.random() > 0.7,
        tags: [p.brand, p.category]
      }));
      await Product.insertMany(productDocs);
      console.log(`✅ Created ${productDocs.length} products\n`);
    }

    // Create Orders, Transactions, Reviews, Interactions
    const allUsers = await User.find({ role: 'customer' });
    const allProducts = await Product.find();
    
    const targetOrders = 4000;
    const currentOrders = counts[3];
    
    if (currentOrders < targetOrders) {
      console.log(`💳 Creating ${targetOrders - currentOrders} orders with transactions...\n`);
      
      const batchSize = 100;
      const numBatches = Math.ceil((targetOrders - currentOrders) / batchSize);
      
      for (let batch = 0; batch < numBatches; batch++) {
        const orders = [];
        const transactions = [];
        const interactions = [];
        const reviews = [];
        
        const start = batch * batchSize;
        const end = Math.min(start + batchSize, targetOrders - currentOrders);
        
        for (let i = start; i < end; i++) {
          const customer = randomElement(allUsers);
          const numItems = randomInt(1, 3);
          const transactionDate = randomDate(new Date('2023-01-01'), new Date());
          
          const orderItems = [];
          let totalAmount = 0;
          const selectedProducts = [];
          
          for (let j = 0; j < numItems; j++) {
            const product = randomElement(allProducts);
            const quantity = randomInt(1, 2);
            const price = product.price;
            
            orderItems.push({
              product: product._id,
              name: product.name,
              quantity,
              price,
              image: product.images[0],
              brand: product.brand
            });
            
            selectedProducts.push(product._id);
            totalAmount += price * quantity;
          }
          
          const shippingCost = totalAmount > 100 ? 0 : 9.99;
          const taxAmount = totalAmount * 0.08;
          const finalTotal = totalAmount + shippingCost + taxAmount;
          
          const order = {
            user: customer._id,
            orderItems,
            shippingAddress: customer.addresses[0],
            paymentMethod: randomElement(['credit_card', 'paypal', 'stripe']),
            taxAmount,
            shippingCost,
            totalAmount: finalTotal,
            orderStatus: 'delivered',
            isPaid: true,
            paidAt: transactionDate,
            isDelivered: true,
            deliveredAt: new Date(transactionDate.getTime() + randomInt(2, 7) * 24 * 60 * 60 * 1000),
            deviceType: randomElement(['mobile', 'desktop', 'tablet']),
            createdAt: transactionDate,
            updatedAt: transactionDate
          };
          orders.push(order);
          
          // Add interactions
          selectedProducts.forEach(productId => {
            interactions.push({
              user: customer._id,
              product: productId,
              interactionType: 'view',
              deviceType: order.deviceType,
              createdAt: new Date(transactionDate.getTime() - 10 * 60 * 1000)
            });
            interactions.push({
              user: customer._id,
              product: productId,
              interactionType: 'purchase',
              deviceType: order.deviceType,
              createdAt: transactionDate
            });
          });
          
          // Add review (20% chance)
          if (Math.random() < 0.2) {
            const reviewProduct = randomElement(selectedProducts);
            const rating = randomInt(4, 5);
            reviews.push({
              product: reviewProduct,
              user: customer._id,
              rating,
              title: 'Great Product',
              comment: 'Very satisfied with this purchase!',
              sentimentScore: 0.8,
              sentimentLabel: 'positive',
              isVerifiedPurchase: true,
              createdAt: new Date(transactionDate.getTime() + randomInt(1, 7) * 24 * 60 * 60 * 1000)
            });
          }
        }
        
        // Insert batch
        const createdOrders = await Order.insertMany(orders);
        
        // Create transactions linked to orders
        createdOrders.forEach((order, idx) => {
          transactions.push({
            customerId: order.user,
            orderId: order._id,
            transactionDate: order.createdAt,
            amount: order.totalAmount,
            itemsPurchased: order.orderItems.length,
            productIds: order.orderItems.map(item => item.product),
            paymentMethod: order.paymentMethod,
            paymentStatus: 'completed',
            device: order.deviceType,
            createdAt: order.createdAt,
            updatedAt: order.createdAt
          });
        });
        
        await Transaction.insertMany(transactions);
        await ProductInteraction.insertMany(interactions);
        if (reviews.length > 0) await Review.insertMany(reviews);
        
        console.log(`   ✅ Batch ${batch + 1}/${numBatches}: ${end - start} orders, ${transactions.length} transactions, ${interactions.length} interactions, ${reviews.length} reviews`);
      }
      
      console.log('\n✅ All data created successfully!\n');
    }

    // Final count
    const finalCounts = await Promise.all([
      User.countDocuments(),
      Category.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
      Transaction.countDocuments(),
      Review.countDocuments(),
      ProductInteraction.countDocuments(),
    ]);

    console.log('🎉 Database Seeding Complete!\n');
    console.log('═'.repeat(50));
    console.log('📊 Final Database State:');
    console.log(`   Users: ${finalCounts[0]}`);
    console.log(`   Categories: ${finalCounts[1]}`);
    console.log(`   Products: ${finalCounts[2]}`);
    console.log(`   Orders: ${finalCounts[3]}`);
    console.log(`   Transactions: ${finalCounts[4]}`);
    console.log(`   Reviews: ${finalCounts[5]}`);
    console.log(`   Interactions: ${finalCounts[6]}`);
    console.log(`   TOTAL: ${finalCounts.reduce((a, b) => a + b, 0)} records`);
    console.log('═'.repeat(50));
    console.log('\n🔐 Login Credentials:');
    console.log('   Email: admin@elecxo.com');
    console.log('   Password: password123\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
    throw error;
  } finally {
    await mongoose.disconnect();
    console.log('👋 Disconnected from MongoDB\n');
  }
};

quickSeed();
