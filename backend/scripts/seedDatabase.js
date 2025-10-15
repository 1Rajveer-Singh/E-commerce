import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import { connectDB } from '../config/database.js';

// Load environment variables
dotenv.config();

// Sample categories
const sampleCategories = [
  {
    name: "Smartphones",
    description: "Latest smartphones and mobile devices",
    slug: "smartphones"
  },
  {
    name: "Laptops", 
    description: "Laptops and portable computers",
    slug: "laptops"
  },
  {
    name: "Audio",
    description: "Headphones, speakers, and audio equipment", 
    slug: "audio"
  },
  {
    name: "Tablets",
    description: "Tablets and e-readers",
    slug: "tablets"
  },
  {
    name: "TVs & Displays", 
    description: "Televisions and computer monitors",
    slug: "tvs-displays"
  }
];

// Sample products data for Elecxo electronics store
const sampleProducts = [
  {
    name: "iPhone 15 Pro Max",
    description: "The most advanced iPhone ever. Featuring the new A17 Pro chip, titanium design, and Action Button.",
    slug: "iphone-15-pro-max",
    category: "Smartphones",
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
    pricing: {
      originalPrice: 1199.99,
      salePrice: 1099.99,
      currency: "USD"
    },
    inventory: {
      quantity: 50,
      trackQuantity: true,
      allowBackorders: false
    },
    specifications: {
      "Display": "6.7-inch Super Retina XDR",
      "Chip": "A17 Pro",
      "Camera": "48MP Main, 12MP Ultra Wide",
      "Battery": "Up to 29 hours video playback",
      "Storage": "128GB, 256GB, 512GB, 1TB"
    },
    variants: [
      { name: "Color", options: ["Natural Titanium", "Blue Titanium", "White Titanium", "Black Titanium"] },
      { name: "Storage", options: ["128GB", "256GB", "512GB", "1TB"] }
    ],
    seo: {
      metaTitle: "iPhone 15 Pro Max - Buy Online at Elecxo",
      metaDescription: "Get the latest iPhone 15 Pro Max with A17 Pro chip and titanium design. Free shipping available.",
      keywords: ["iPhone", "Apple", "smartphone", "mobile", "A17 Pro"]
    },
    isActive: true,
    isFeatured: true
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "The ultimate Galaxy experience with S Pen, AI features, and 200MP camera system.",
    slug: "samsung-galaxy-s24-ultra",
    category: "Smartphones",
    brand: "Samsung",
    images: [
      {
        url: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500",
        alt: "Samsung Galaxy S24 Ultra",
        isPrimary: true
      }
    ],
    pricing: {
      originalPrice: 1299.99,
      salePrice: 1199.99,
      currency: "USD"
    },
    inventory: {
      quantity: 35,
      trackQuantity: true,
      allowBackorders: false
    },
    specifications: {
      "Display": "6.8-inch Dynamic AMOLED 2X",
      "Processor": "Snapdragon 8 Gen 3",
      "Camera": "200MP Main + 12MP Ultra Wide",
      "Battery": "5000mAh",
      "S Pen": "Built-in S Pen"
    },
    isActive: true,
    isFeatured: true
  },
  {
    name: "MacBook Pro 14-inch M3",
    description: "Supercharged by M3 chip. Built for Apple Intelligence. Perfect for professionals.",
    slug: "macbook-pro-14-m3",
    category: "Laptops",
    brand: "Apple",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
        alt: "MacBook Pro 14-inch",
        isPrimary: true
      }
    ],
    pricing: {
      originalPrice: 1999.99,
      salePrice: 1799.99,
      currency: "USD"
    },
    inventory: {
      quantity: 25,
      trackQuantity: true,
      allowBackorders: true
    },
    specifications: {
      "Chip": "Apple M3",
      "Display": "14.2-inch Liquid Retina XDR",
      "Memory": "8GB unified memory",
      "Storage": "512GB SSD",
      "Battery": "Up to 22 hours"
    },
    isActive: true,
    isFeatured: true
  },
  {
    name: "Dell XPS 13 Plus",
    description: "Ultra-premium laptop with InfinityEdge display and 12th Gen Intel processors.",
    slug: "dell-xps-13-plus",
    category: "Laptops",
    brand: "Dell",
    images: [
      {
        url: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
        alt: "Dell XPS 13 Plus",
        isPrimary: true
      }
    ],
    pricing: {
      originalPrice: 1399.99,
      salePrice: 1299.99,
      currency: "USD"
    },
    inventory: {
      quantity: 20,
      trackQuantity: true,
      allowBackorders: false
    },
    specifications: {
      "Processor": "12th Gen Intel Core i7",
      "Display": "13.4-inch OLED touch display",
      "Memory": "16GB LPDDR5",
      "Storage": "512GB PCIe NVMe SSD",
      "Graphics": "Intel Iris Xe"
    },
    isActive: true
  },
  {
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise canceling with crystal clear hands-free calling and Alexa voice control.",
    slug: "sony-wh1000xm5-headphones",
    category: "Audio",
    brand: "Sony",
    images: [
      {
        url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
        alt: "Sony WH-1000XM5 Headphones",
        isPrimary: true
      }
    ],
    pricing: {
      originalPrice: 399.99,
      salePrice: 349.99,
      currency: "USD"
    },
    inventory: {
      quantity: 40,
      trackQuantity: true,
      allowBackorders: false
    },
    specifications: {
      "Noise Canceling": "Industry-leading",
      "Battery Life": "Up to 30 hours",
      "Quick Charge": "3 min charge for 3 hours playback",
      "Connectivity": "Bluetooth 5.2, NFC",
      "Weight": "250g"
    },
    variants: [
      { name: "Color", options: ["Black", "Silver"] }
    ],
    isActive: true,
    isFeatured: true
  },
  {
    name: "AirPods Pro (2nd Generation)",
    description: "Richer audio experience with Adaptive Transparency, Personalized Spatial Audio, and longer battery life.",
    slug: "airpods-pro-2nd-gen",
    category: "Audio",
    brand: "Apple",
    images: [
      {
        url: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500",
        alt: "AirPods Pro 2nd Generation",
        isPrimary: true
      }
    ],
    pricing: {
      originalPrice: 249.99,
      salePrice: 199.99,
      currency: "USD"
    },
    inventory: {
      quantity: 60,
      trackQuantity: true,
      allowBackorders: false
    },
    specifications: {
      "Chip": "H2 chip",
      "Battery Life": "Up to 6 hours listening time",
      "Case Battery": "Up to 30 hours total",
      "Features": "Active Noise Cancellation, Transparency mode",
      "Charging": "MagSafe, Qi wireless charging"
    },
    isActive: true,
    isFeatured: true
  },
  {
    name: "iPad Pro 12.9-inch M2",
    description: "The ultimate iPad experience with M2 chip, Liquid Retina XDR display, and Apple Pencil support.",
    slug: "ipad-pro-129-m2",
    category: "Tablets",
    brand: "Apple",
    images: [
      {
        url: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
        alt: "iPad Pro 12.9-inch",
        isPrimary: true
      }
    ],
    pricing: {
      originalPrice: 1099.99,
      salePrice: 999.99,
      currency: "USD"
    },
    inventory: {
      quantity: 30,
      trackQuantity: true,
      allowBackorders: true
    },
    specifications: {
      "Chip": "Apple M2",
      "Display": "12.9-inch Liquid Retina XDR",
      "Storage": "128GB, 256GB, 512GB, 1TB, 2TB",
      "Camera": "12MP Wide, 10MP Ultra Wide",
      "Connectivity": "Wi-Fi 6E, 5G (cellular models)"
    },
    variants: [
      { name: "Storage", options: ["128GB", "256GB", "512GB", "1TB", "2TB"] },
      { name: "Connectivity", options: ["Wi-Fi", "Wi-Fi + Cellular"] }
    ],
    isActive: true
  },
  {
    name: "Samsung 55\" Neo QLED 4K TV",
    description: "Quantum Matrix Technology with Mini LEDs delivers brilliant details with precise contrast.",
    slug: "samsung-55-neo-qled-4k-tv",
    category: "TVs & Displays",
    brand: "Samsung",
    images: [
      {
        url: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500",
        alt: "Samsung Neo QLED TV",
        isPrimary: true
      }
    ],
    pricing: {
      originalPrice: 1799.99,
      salePrice: 1599.99,
      currency: "USD"
    },
    inventory: {
      quantity: 15,
      trackQuantity: true,
      allowBackorders: false
    },
    specifications: {
      "Screen Size": "55 inches",
      "Resolution": "4K Ultra HD (3840 x 2160)",
      "Technology": "Neo QLED with Quantum Matrix",
      "Smart Platform": "Tizen OS",
      "HDR": "HDR10+ Adaptive, Quantum HDR",
      "Gaming": "4K 120Hz, VRR, ALLM"
    },
    isActive: true,
    isFeatured: true
  }
];

// Sample admin user
const adminUser = {
  firstName: "Admin",
  lastName: "User",
  email: "admin@elecxo.com",
  password: "admin123",
  role: "admin",
  isEmailVerified: true,
  isActive: true
};

const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();

    console.log('🗑️  Clearing existing data...');
    
    // Clear existing products and admin user
    await Product.deleteMany({});
    await User.deleteOne({ email: adminUser.email });

    console.log('👤 Creating admin user...');
    
    // Create admin user
    const admin = new User(adminUser);
    await admin.save();

    console.log('📦 Seeding products...');
    
    // Insert sample products
    const products = await Product.insertMany(sampleProducts);

    console.log(`✅ Successfully seeded database:`);
    console.log(`   - Created ${products.length} products`);
    console.log(`   - Created 1 admin user`);
    console.log(`   - Admin credentials: ${adminUser.email} / ${adminUser.password}`);
    
    console.log('\n🎉 Database seeding completed successfully!');
    
    // Display some sample products
    console.log('\n📱 Sample Products Created:');
    products.slice(0, 3).forEach((product, index) => {
      console.log(`   ${index + 1}. ${product.name} - $${product.pricing.salePrice}`);
    });
    
    process.exit(0);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();