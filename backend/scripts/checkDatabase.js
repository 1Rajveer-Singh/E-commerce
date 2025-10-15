import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';

// Load environment variables
dotenv.config();

async function checkDatabase() {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/elecxo_db';
    console.log('Connecting to:', uri);
    
    await mongoose.connect(uri);
    console.log('✅ Connected to database');
    
    const count = await Product.countDocuments();
    console.log(`📊 Total products in database: ${count}`);
    
    // Get sample products
    const samples = await Product.find().limit(5).select('name brand salePrice category');
    console.log('\n📋 Sample products:');
    samples.forEach((product, index) => {
      console.log(`   ${index + 1}. ${product.name} - ₹${product.salePrice} (${product.brand})`);
    });
    
  } catch (error) {
    console.error('❌ Database error:', error);
  } finally {
    mongoose.connection.close();
  }
}

checkDatabase();