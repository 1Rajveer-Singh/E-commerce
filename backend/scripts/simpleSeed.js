import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import { connectDB } from '../config/database.js';

// Load environment variables
dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();

    console.log('🗑️  Clearing existing data...');
    
    // Clear existing data
    await Product.deleteMany({});
    await User.deleteOne({ email: 'admin@elecxo.com' });
    await Category.deleteMany({});

    console.log('📂 Creating categories...');
    
    // Create categories
    const categories = await Category.insertMany([
      { name: "Smartphones", slug: "smartphones", description: "Latest smartphones and mobile devices" },
      { name: "Laptops", slug: "laptops", description: "Laptops and portable computers" },
      { name: "Audio", slug: "audio", description: "Headphones, speakers, and audio equipment" },
      { name: "Tablets", slug: "tablets", description: "Tablets and e-readers" },
      { name: "TVs & Displays", slug: "tvs-displays", description: "Televisions and computer monitors" }
    ]);

    console.log('👤 Creating admin user...');
    
    // Create admin user
    const admin = new User({
      firstName: "Admin",
      lastName: "User", 
      email: "admin@elecxo.com",
      password: "admin123",
      role: "admin",
      isEmailVerified: true,
      isActive: true
    });
    await admin.save();

    console.log('📦 Creating sample products...');
    
    // Create sample products
    const products = [];

    // iPhone 15 Pro Max
    products.push({
      name: "iPhone 15 Pro Max",
      slug: "iphone-15-pro-max",
      description: "The most advanced iPhone ever. Featuring the new A17 Pro chip, titanium design, and Action Button.",
      sku: "IPHONE15-PRO-MAX",
      basePrice: 99900,
      salePrice: 91500,
      category: categories.find(c => c.name === "Smartphones")._id,
      brand: "Apple",
      images: [
        {
          url: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
          alt: "iPhone 15 Pro Max front view",
          isPrimary: true
        },
        {
          url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500", 
          alt: "iPhone 15 Pro Max back view",
          isPrimary: false
        }
      ],
      stock: 50,
      specifications: [
        { name: "Display", value: "6.7-inch Super Retina XDR" },
        { name: "Chip", value: "A17 Pro" },
        { name: "Camera", value: "48MP Main, 12MP Ultra Wide" },
        { name: "Battery", value: "Up to 29 hours video playback" }
      ],
      variants: [
        {
          name: "iPhone 15 Pro Max - Natural Titanium - 128GB",
          sku: "IPHONE15-PRO-MAX-NT-128",
          price: 91500,
          stock: 15,
          attributes: [
            { name: "Color", value: "Natural Titanium" },
            { name: "Storage", value: "128GB" }
          ]
        }
      ],
      tags: ["smartphone", "apple", "5g", "premium"],
      isActive: true,
      isFeatured: true
    });

    // MacBook Pro
    products.push({
      name: "MacBook Pro 14-inch M3",
      slug: "macbook-pro-14-m3", 
      description: "Supercharged by M3 chip. Built for Apple Intelligence. Perfect for professionals.",
      sku: "MBP14-M3-512",
      basePrice: 166300,
      salePrice: 149600,
      category: categories.find(c => c.name === "Laptops")._id,
      brand: "Apple",
      images: [
        {
          url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
          alt: "MacBook Pro 14-inch M3",
          isPrimary: true
        }
      ],
      stock: 25,
      specifications: [
        { name: "Chip", value: "Apple M3" },
        { name: "Display", value: "14.2-inch Liquid Retina XDR" },
        { name: "Memory", value: "8GB unified memory" },
        { name: "Storage", value: "512GB SSD" }
      ],
      variants: [
        {
          name: "MacBook Pro 14-inch M3 - Space Gray - 512GB",
          sku: "MBP14-M3-SG-512",
          price: 1799.99,
          stock: 25,
          attributes: [
            { name: "Color", value: "Space Gray" },
            { name: "Storage", value: "512GB" }
          ]
        }
      ],
      tags: ["laptop", "apple", "m3", "professional"],
      isActive: true,
      isFeatured: true
    });

    // Sony Headphones
    products.push({
      name: "Sony WH-1000XM5",
      slug: "sony-wh1000xm5-headphones",
      description: "Industry-leading noise canceling with crystal clear hands-free calling and Alexa voice control.",
      sku: "SONY-WH1000XM5",
      basePrice: 33300,
      salePrice: 29100,
      category: categories.find(c => c.name === "Audio")._id,
      brand: "Sony",
      images: [
        {
          url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
          alt: "Sony WH-1000XM5 Headphones",
          isPrimary: true
        }
      ],
      stock: 40,
      specifications: [
        { name: "Noise Canceling", value: "Industry-leading" },
        { name: "Battery Life", value: "Up to 30 hours" },
        { name: "Quick Charge", value: "3 min charge for 3 hours playback" },
        { name: "Weight", value: "250g" }
      ],
      variants: [
        {
          name: "Sony WH-1000XM5 - Black",
          sku: "SONY-WH1000XM5-BLK", 
          price: 349.99,
          stock: 40,
          attributes: [
            { name: "Color", value: "Black" }
          ]
        }
      ],
      tags: ["headphones", "sony", "noise-canceling", "wireless"],
      isActive: true,
      isFeatured: true
    });

    // AirPods Pro
    products.push({
      name: "AirPods Pro (2nd Generation)",
      slug: "airpods-pro-2nd-gen",
      description: "Richer audio experience with Adaptive Transparency, Personalized Spatial Audio, and longer battery life.",
      sku: "AIRPODS-PRO-2ND",
      basePrice: 20800,
      salePrice: 16600,
      category: categories.find(c => c.name === "Audio")._id,
      brand: "Apple",
      images: [
        {
          url: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500",
          alt: "AirPods Pro 2nd Generation",
          isPrimary: true
        }
      ],
      stock: 60,
      specifications: [
        { name: "Chip", value: "H2 chip" },
        { name: "Battery Life", value: "Up to 6 hours listening time" },
        { name: "Case Battery", value: "Up to 30 hours total" },
        { name: "Features", value: "Active Noise Cancellation, Transparency mode" }
      ],
      variants: [
        {
          name: "AirPods Pro (2nd Generation)",
          sku: "AIRPODS-PRO-2ND-WHT",
          price: 199.99,
          stock: 60,
          attributes: [
            { name: "Color", value: "White" }
          ]
        }
      ],
      tags: ["earbuds", "apple", "wireless", "noise-canceling"],
      isActive: true,
      isFeatured: true
    });

    // iPad Pro
    products.push({
      name: "iPad Pro 12.9-inch M2",
      slug: "ipad-pro-129-m2",
      description: "The ultimate iPad experience with M2 chip, Liquid Retina XDR display, and Apple Pencil support.",
      sku: "IPAD-PRO-129-M2",
      basePrice: 91500,
      salePrice: 83200,
      category: categories.find(c => c.name === "Tablets")._id,
      brand: "Apple",
      images: [
        {
          url: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
          alt: "iPad Pro 12.9-inch M2",
          isPrimary: true
        }
      ],
      stock: 30,
      specifications: [
        { name: "Chip", value: "Apple M2" },
        { name: "Display", value: "12.9-inch Liquid Retina XDR" },
        { name: "Storage", value: "128GB, 256GB, 512GB, 1TB, 2TB" },
        { name: "Camera", value: "12MP Wide, 10MP Ultra Wide" }
      ],
      variants: [
        {
          name: "iPad Pro 12.9-inch M2 - Wi-Fi - 128GB",
          sku: "IPAD-PRO-129-M2-128",
          price: 999.99,
          stock: 30,
          attributes: [
            { name: "Connectivity", value: "Wi-Fi" },
            { name: "Storage", value: "128GB" }
          ]
        }
      ],
      tags: ["tablet", "apple", "m2", "pro"],
      isActive: true
    });

    await Product.insertMany(products);

    console.log(`✅ Successfully seeded database:`);
    console.log(`   - Created ${categories.length} categories`);
    console.log(`   - Created ${products.length} products`);
    console.log(`   - Created 1 admin user`);
    console.log(`   - Admin credentials: admin@elecxo.com / admin123`);
    
    console.log('\n🎉 Database seeding completed successfully!');
    
    // Display sample products
    console.log('\n📱 Sample Products Created:');
    products.forEach((product, index) => {
      console.log(`   ${index + 1}. ${product.name} - $${product.salePrice}`);
    });
    
    process.exit(0);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();