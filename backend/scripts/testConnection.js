import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import { connectDB } from '../config/database.js';

dotenv.config();

async function testConnection() {
  try {
    console.log('🔗 Testing database connection...');
    await connectDB();
    console.log('✅ Database connected successfully');
    
    // Check existing products count
    const existingCount = await Product.countDocuments();
    console.log(`📊 Existing products in database: ${existingCount}`);
    
    // Check categories
    const categories = await Category.find();
    console.log(`📂 Categories found: ${categories.length}`);
    categories.forEach(cat => console.log(`   - ${cat.name} (${cat._id})`));
    
    // Test creating one product
    console.log('\n🧪 Testing product creation...');
    
    const testProduct = new Product({
      name: 'Test iPhone 15 Pro Max Premium',
      slug: 'test-iphone-15-pro-max-premium',
      description: 'Test product for database connectivity',
      sku: 'TEST-IPHONE-15-PRO-MAX-PREMIUM-001',
      basePrice: 159900,
      salePrice: 139900,
      category: categories.find(cat => cat.name.toLowerCase().includes('smartphone'))?._id || categories[0]._id,
      brand: 'Apple',
      images: [{
        url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
        alt: 'Test iPhone image',
        isPrimary: true
      }],
      stock: 50,
      specifications: [
        { name: 'Display', value: '6.7"' },
        { name: 'RAM', value: '8GB' },
        { name: 'Storage', value: '256GB' },
        { name: 'Operating System', value: 'iOS 17' }
      ],
      tags: ['smartphones', 'apple', 'premium', 'test'],
      analytics: {
        viewCount: 0,
        uniqueViews: 0,
        purchaseCount: 0,
        cartAdditions: 0,
        wishlistCount: 0,
        searchAppearances: 0,
        clickThroughRate: 0,
        conversionRate: 0,
        totalRevenue: 0,
        averageOrderValue: 0
      },
      mlFeatures: {
        popularityScore: 0.8,
        trendingScore: 0.9,
        qualityScore: 0.95,
        priceCompetitiveness: 0.7,
        customerSatisfaction: 0.9,
        churnRisk: 0.1,
        crossSellPotential: 0.8,
        segmentAffinity: [
          { segment: 'new_customers', affinityScore: 0.7 },
          { segment: 'loyal_customers', affinityScore: 0.9 },
          { segment: 'champions', affinityScore: 0.95 }
        ],
        featureVector: Array.from({ length: 50 }, () => Math.random() * 2 - 1)
      },
      averageRating: 4.5,
      numReviews: 0,
      ratingBreakdown: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
      isActive: true,
      isFeatured: false,
      publishedAt: new Date()
    });
    
    await testProduct.save();
    console.log('✅ Test product created successfully');
    
    // Clean up test product
    await Product.deleteOne({ sku: 'TEST-IPHONE-15-PRO-MAX-PREMIUM-001' });
    console.log('🧹 Test product cleaned up');
    
    console.log('\n🎉 Database connection test completed successfully!');
    console.log('Ready to proceed with mass product generation.');
    
  } catch (error) {
    console.error('❌ Database test failed:', error);
    console.error('Stack trace:', error.stack);
  } finally {
    mongoose.connection.close();
  }
}

testConnection();