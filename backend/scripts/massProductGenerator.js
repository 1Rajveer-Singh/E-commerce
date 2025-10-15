import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import { connectDB } from '../config/database.js';

// Load environment variables
dotenv.config();

// Indian product data with realistic INR pricing
const PRODUCT_DATA = {
  smartphones: {
    brands: ['Apple', 'Samsung', 'OnePlus', 'Xiaomi', 'Oppo', 'Vivo', 'Realme', 'Google Pixel', 'Nothing', 'iQOO'],
    models: {
      'Apple': ['iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15 Plus', 'iPhone 15', 'iPhone 14 Pro', 'iPhone 14', 'iPhone SE'],
      'Samsung': ['Galaxy S24 Ultra', 'Galaxy S24+', 'Galaxy S24', 'Galaxy A54', 'Galaxy A34', 'Galaxy M34', 'Galaxy F54'],
      'OnePlus': ['12 Pro', '12', '11T Pro', '11T', 'Nord CE3', 'Nord 3', 'Nord CE2'],
      'Xiaomi': ['14 Ultra', '14 Pro', '14', 'Redmi Note 13 Pro', 'Redmi Note 13', '13T Pro', '13T'],
      'Oppo': ['Find X7 Pro', 'Find X7', 'Reno 11 Pro', 'Reno 11', 'F25 Pro', 'F25', 'A79'],
      'Vivo': ['X100 Pro', 'X100', 'V30 Pro', 'V30', 'T3 Pro', 'T3', 'Y78'],
      'Realme': ['GT Neo6', 'GT6', '12 Pro+', '12 Pro', '12', 'C67', 'C65'],
      'Google Pixel': ['8 Pro', '8', '7a', '7 Pro', '7', '6a'],
      'Nothing': ['Phone (2a)', 'Phone (2)', 'Phone (1)'],
      'iQOO': ['12 Pro', '12', 'Z9 Pro', 'Z9', 'Neo9 Pro', 'Neo9']
    },
    priceRanges: {
      budget: { min: 8000, max: 20000 },
      mid: { min: 20000, max: 50000 },
      premium: { min: 50000, max: 100000 },
      flagship: { min: 100000, max: 200000 }
    },
    specifications: {
      storage: ['64GB', '128GB', '256GB', '512GB', '1TB'],
      ram: ['4GB', '6GB', '8GB', '12GB', '16GB'],
      colors: ['Black', 'White', 'Blue', 'Pink', 'Green', 'Purple', 'Gold', 'Silver', 'Red'],
      displays: ['6.1"', '6.4"', '6.5"', '6.7"', '6.8"', '6.9"'],
      batteries: ['4000mAh', '4500mAh', '5000mAh', '5500mAh']
    }
  },
  
  laptops: {
    brands: ['Apple', 'Dell', 'HP', 'Lenovo', 'Asus', 'Acer', 'MSI', 'Alienware', 'Surface'],
    models: {
      'Apple': ['MacBook Pro 16"', 'MacBook Pro 14"', 'MacBook Air 15"', 'MacBook Air 13"'],
      'Dell': ['XPS 15', 'XPS 13', 'Inspiron 15', 'Inspiron 14', 'Alienware m15', 'Latitude 15'],
      'HP': ['Spectre x360', 'Envy 15', 'Pavilion 15', 'EliteBook 15', 'Omen 15', 'ZBook 15'],
      'Lenovo': ['ThinkPad X1 Carbon', 'ThinkPad T15', 'IdeaPad 5', 'Legion 5 Pro', 'Yoga 7i'],
      'Asus': ['ZenBook Pro 15', 'ZenBook 14', 'ROG Strix G15', 'TUF Gaming F15', 'VivoBook 15'],
      'Acer': ['Swift 3', 'Aspire 5', 'Predator Helios 300', 'Nitro 5', 'ConceptD 5'],
      'MSI': ['Creator Z16', 'Stealth 15M', 'GF63 Thin', 'Katana GF66', 'Modern 15'],
      'Surface': ['Laptop 5', 'Laptop Studio', 'Pro 9', 'Book 3']
    },
    priceRanges: {
      budget: { min: 25000, max: 50000 },
      mid: { min: 50000, max: 100000 },
      premium: { min: 100000, max: 200000 },
      workstation: { min: 200000, max: 400000 }
    }
  },
  
  audio: {
    brands: ['Sony', 'Bose', 'JBL', 'Sennheiser', 'Audio-Technica', 'Beats', 'Skullcandy', 'boAt', 'Noise'],
    categories: ['Wireless Headphones', 'Wired Headphones', 'Earbuds', 'Speakers', 'Soundbars'],
    priceRanges: {
      budget: { min: 500, max: 3000 },
      mid: { min: 3000, max: 15000 },
      premium: { min: 15000, max: 50000 }
    }
  },
  
  appliances: {
    brands: ['Samsung', 'LG', 'Whirlpool', 'Godrej', 'Haier', 'Bosch', 'IFB', 'Voltas'],
    categories: ['Refrigerators', 'Washing Machines', 'Air Conditioners', 'Microwave Ovens', 'Dishwashers'],
    priceRanges: {
      budget: { min: 15000, max: 30000 },
      mid: { min: 30000, max: 75000 },
      premium: { min: 75000, max: 150000 }
    }
  },
  
  fashion: {
    brands: ['Nike', 'Adidas', 'Puma', 'Reebok', 'Levi\'s', 'H&M', 'Zara', 'Allen Solly', 'Peter England'],
    categories: ['T-Shirts', 'Jeans', 'Sneakers', 'Formal Shirts', 'Casual Shoes', 'Jackets', 'Dresses'],
    priceRanges: {
      budget: { min: 500, max: 2000 },
      mid: { min: 2000, max: 8000 },
      premium: { min: 8000, max: 25000 }
    }
  }
};

// Unsplash image collections for different categories
const IMAGE_COLLECTIONS = {
  smartphones: [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
    'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500',
    'https://images.unsplash.com/photo-1605236453806-b25f971c4b4e?w=500',
    'https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500',
    'https://images.unsplash.com/photo-1520923642038-b4259acecbd7?w=500'
  ],
  laptops: [
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
    'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500',
    'https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=500'
  ],
  audio: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500',
    'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500'
  ],
  appliances: [
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500',
    'https://images.unsplash.com/photo-1571175351635-68d129a43d27?w=500',
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500'
  ],
  fashion: [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500'
  ]
};

// Generate product description based on category and specs
function generateDescription(category, brand, model, specs = {}) {
  const descriptions = {
    smartphones: [
      `Experience the latest in mobile technology with the ${brand} ${model}. Featuring advanced camera systems, powerful performance, and all-day battery life.`,
      `Discover the ${brand} ${model} - where innovation meets style. Premium build quality and cutting-edge features in a sleek design.`,
      `The ${brand} ${model} redefines smartphone excellence with superior display quality, lightning-fast processing, and exceptional photography capabilities.`
    ],
    laptops: [
      `Unleash your productivity with the ${brand} ${model}. Engineered for performance, designed for professionals who demand excellence.`,
      `The ${brand} ${model} combines power and portability, perfect for work, creativity, and entertainment on the go.`,
      `Experience seamless computing with the ${brand} ${model}. Advanced processors, stunning displays, and premium build quality.`
    ],
    audio: [
      `Immerse yourself in superior sound quality with the ${brand} ${model}. Crystal-clear audio and comfort that lasts all day.`,
      `The ${brand} ${model} delivers professional-grade audio performance with advanced noise cancellation and premium materials.`,
      `Elevate your listening experience with the ${brand} ${model}. Exceptional sound quality meets modern convenience.`
    ],
    appliances: [
      `Transform your home with the ${brand} ${model}. Energy-efficient design meets advanced functionality for modern living.`,
      `The ${brand} ${model} brings convenience and efficiency to your daily routine with smart features and reliable performance.`,
      `Experience next-level home automation with the ${brand} ${model}. Designed for the modern Indian household.`
    ],
    fashion: [
      `Express your style with the ${brand} ${model}. Premium quality and contemporary design for the fashion-forward individual.`,
      `The ${brand} ${model} combines comfort and style, perfect for any occasion. Crafted with attention to detail.`,
      `Upgrade your wardrobe with the ${brand} ${model}. Trendy designs that reflect your personality and lifestyle.`
    ]
  };
  
  const categoryDescriptions = descriptions[category] || descriptions.smartphones;
  return categoryDescriptions[Math.floor(Math.random() * categoryDescriptions.length)];
}

// Generate specifications based on category
function generateSpecifications(category, brand) {
  const specs = [];
  
  switch(category) {
    case 'smartphones':
      specs.push(
        { name: 'Display', value: PRODUCT_DATA.smartphones.specifications.displays[Math.floor(Math.random() * PRODUCT_DATA.smartphones.specifications.displays.length)] },
        { name: 'RAM', value: PRODUCT_DATA.smartphones.specifications.ram[Math.floor(Math.random() * PRODUCT_DATA.smartphones.specifications.ram.length)] },
        { name: 'Storage', value: PRODUCT_DATA.smartphones.specifications.storage[Math.floor(Math.random() * PRODUCT_DATA.smartphones.specifications.storage.length)] },
        { name: 'Battery', value: PRODUCT_DATA.smartphones.specifications.batteries[Math.floor(Math.random() * PRODUCT_DATA.smartphones.specifications.batteries.length)] },
        { name: 'Operating System', value: brand === 'Apple' ? 'iOS 17' : 'Android 14' }
      );
      break;
    case 'laptops':
      specs.push(
        { name: 'Processor', value: brand === 'Apple' ? 'M3 Pro Chip' : 'Intel Core i7-13700H' },
        { name: 'RAM', value: ['8GB', '16GB', '32GB'][Math.floor(Math.random() * 3)] },
        { name: 'Storage', value: ['256GB SSD', '512GB SSD', '1TB SSD'][Math.floor(Math.random() * 3)] },
        { name: 'Display', value: ['14-inch', '15.6-inch', '16-inch'][Math.floor(Math.random() * 3)] },
        { name: 'Graphics', value: brand === 'Apple' ? 'Integrated' : 'NVIDIA RTX 4060' }
      );
      break;
    case 'audio':
      specs.push(
        { name: 'Driver Size', value: ['40mm', '50mm', '6mm'][Math.floor(Math.random() * 3)] },
        { name: 'Frequency Response', value: '20Hz - 20kHz' },
        { name: 'Connectivity', value: ['Bluetooth 5.3', 'Wired 3.5mm', 'USB-C'][Math.floor(Math.random() * 3)] },
        { name: 'Battery Life', value: ['20 hours', '30 hours', '40 hours'][Math.floor(Math.random() * 3)] }
      );
      break;
  }
  
  return specs;
}

// Generate variants for a product
function generateVariants(category, brand, model, basePrice) {
  const variants = [];
  
  if (category === 'smartphones') {
    const colors = PRODUCT_DATA.smartphones.specifications.colors.slice(0, 3);
    const storages = ['128GB', '256GB', '512GB'];
    
    colors.forEach((color, colorIndex) => {
      storages.forEach((storage, storageIndex) => {
        const priceMultiplier = 1 + (storageIndex * 0.25); // Increase price for higher storage
        variants.push({
          name: `${model} - ${color} - ${storage}`,
          sku: `${brand.toUpperCase().replace(/\s+/g, '')}-${model.toUpperCase().replace(/\s+/g, '')}-${color.toUpperCase()}-${storage}`,
          price: Math.round(basePrice * priceMultiplier),
          stock: Math.floor(Math.random() * 50) + 10,
          attributes: [
            { name: 'Color', value: color },
            { name: 'Storage', value: storage }
          ]
        });
      });
    });
  } else if (category === 'fashion') {
    const sizes = ['S', 'M', 'L', 'XL', 'XXL'];
    const colors = ['Black', 'White', 'Blue', 'Red'];
    
    sizes.forEach(size => {
      colors.slice(0, 2).forEach(color => {
        variants.push({
          name: `${model} - ${color} - ${size}`,
          sku: `${brand.toUpperCase().replace(/\s+/g, '')}-${model.toUpperCase().replace(/\s+/g, '')}-${color.toUpperCase()}-${size}`,
          price: basePrice,
          stock: Math.floor(Math.random() * 100) + 20,
          attributes: [
            { name: 'Color', value: color },
            { name: 'Size', value: size }
          ]
        });
      });
    });
  }
  
  return variants.slice(0, 6); // Limit to 6 variants per product
}

// Generate pricing with realistic discounts
function generatePricing(category, tier) {
  const ranges = PRODUCT_DATA[category]?.priceRanges?.[tier] || { min: 5000, max: 50000 };
  const basePrice = Math.floor(Math.random() * (ranges.max - ranges.min) + ranges.min);
  
  // Generate sale price (5% to 30% discount)
  const discountPercent = Math.random() * 0.25 + 0.05; // 5-30% discount
  const salePrice = Math.floor(basePrice * (1 - discountPercent));
  
  return { basePrice, salePrice };
}

// Generate ML features for a product
function generateMLFeatures() {
  return {
    popularityScore: Math.random(),
    trendingScore: Math.random(),
    qualityScore: Math.random() * 0.3 + 0.7, // Bias towards higher quality
    priceCompetitiveness: Math.random(),
    customerSatisfaction: Math.random() * 0.4 + 0.6, // Bias towards satisfaction
    churnRisk: Math.random() * 0.3, // Lower churn risk
    crossSellPotential: Math.random(),
    segmentAffinity: [
      { segment: 'new_customers', affinityScore: Math.random() },
      { segment: 'loyal_customers', affinityScore: Math.random() },
      { segment: 'champions', affinityScore: Math.random() }
    ],
    featureVector: Array.from({ length: 50 }, () => Math.random() * 2 - 1), // Random embedding
  };
}

async function generateMassProducts() {
  try {
    await connectDB();
    console.log('🚀 Starting mass product generation...');

    // Get existing product count
    const existingCount = await Product.countDocuments();
    console.log(`📊 Existing products in database: ${existingCount}`);

    // Get categories
    const categories = await Category.find();
    console.log(`📂 Categories found: ${categories.length}`);
    
    const categoryMap = {};
    categories.forEach(cat => {
      const key = cat.name.toLowerCase().replace(/[^a-z]/g, '');
      categoryMap[key] = cat._id;
      console.log(`   - ${cat.name} -> ${key}`);
    });

    const products = [];
    let productCount = 0;
    const targetProducts = 10000;
    const batchSize = 50; // Smaller batches for better progress tracking

    // Generate products for each category
    const categoryKeys = Object.keys(PRODUCT_DATA);
    console.log(`\n🏭 Generating products across ${categoryKeys.length} categories...`);
    
    for (let round = 0; round < Math.ceil(targetProducts / (categoryKeys.length * 20)) && productCount < targetProducts; round++) {
      console.log(`\n📋 Generation Round ${round + 1}`);
      
      for (const categoryKey of categoryKeys) {
        if (productCount >= targetProducts) break;
        
        const categoryData = PRODUCT_DATA[categoryKey];
        let categoryId = categoryMap[categoryKey];
        
        // Fallback category mapping
        if (!categoryId) {
          if (categoryKey === 'smartphones') categoryId = categoryMap['smartphones'];
          else if (categoryKey === 'laptops') categoryId = categoryMap['laptops'];
          else if (categoryKey === 'audio') categoryId = categoryMap['audio'];
          else categoryId = categories[0]._id; // Default fallback
        }
        
        console.log(`   🔸 Generating ${categoryKey} products (Category ID: ${categoryId})`);
        
        // Generate products for each brand in category
        for (const brand of categoryData.brands.slice(0, 5)) { // Limit brands per round
          if (productCount >= targetProducts) break;
          
          const models = categoryData.models?.[brand] || [`${brand} Pro`, `${brand} Max`, `${brand} Ultra`];
          
          for (const model of models.slice(0, 3)) { // Limit models per brand
            if (productCount >= targetProducts) break;
            
            // Generate multiple variants of same model with different tiers
            const tiers = Object.keys(categoryData.priceRanges);
            
            for (const tier of tiers.slice(0, 2)) { // Limit tiers per model
              if (productCount >= targetProducts) break;
              
              const { basePrice, salePrice } = generatePricing(categoryKey, tier);
              const description = generateDescription(categoryKey, brand, model);
              const specifications = generateSpecifications(categoryKey, brand);
              const variants = generateVariants(categoryKey, brand, model, salePrice);
              const images = IMAGE_COLLECTIONS[categoryKey] || IMAGE_COLLECTIONS.smartphones;
              
              // Create unique product name with tier
              const productName = `${brand} ${model} ${tier.charAt(0).toUpperCase() + tier.slice(1)}`;
              const slug = productName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
              const sku = `${brand.replace(/\s+/g, '').toUpperCase()}-${model.replace(/\s+/g, '').toUpperCase()}-${tier.toUpperCase()}-${Date.now()}-${productCount}`;
              
              const product = {
                name: productName,
                slug: `${slug}-${Date.now()}-${productCount}`,
                description,
                sku,
                basePrice,
                salePrice,
                category: categoryId,
                brand,
                images: images.slice(0, 3).map((url, index) => ({
                  url,
                  alt: `${productName} image ${index + 1}`,
                  isPrimary: index === 0
                })),
                stock: Math.floor(Math.random() * 100) + 20,
                specifications,
                variants: variants.length > 0 ? variants : undefined,
                tags: [categoryKey, brand.toLowerCase(), tier, 'indian-market'],
                
                // Enhanced analytics with realistic data
                analytics: {
                  viewCount: Math.floor(Math.random() * 1000),
                  uniqueViews: Math.floor(Math.random() * 500),
                  purchaseCount: Math.floor(Math.random() * 50),
                  cartAdditions: Math.floor(Math.random() * 200),
                  wishlistCount: Math.floor(Math.random() * 100),
                  searchAppearances: Math.floor(Math.random() * 300),
                  clickThroughRate: Math.random() * 0.1 + 0.02,
                  conversionRate: Math.random() * 0.05 + 0.01,
                  totalRevenue: Math.floor(Math.random() * 500000),
                  averageOrderValue: salePrice * (0.8 + Math.random() * 0.4)
                },
                
                // ML features
                mlFeatures: generateMLFeatures(),
                
                // Ratings
                averageRating: Math.random() * 2 + 3, // 3-5 stars
                numReviews: Math.floor(Math.random() * 200),
                ratingBreakdown: {
                  5: Math.floor(Math.random() * 100),
                  4: Math.floor(Math.random() * 50),
                  3: Math.floor(Math.random() * 20),
                  2: Math.floor(Math.random() * 10),
                  1: Math.floor(Math.random() * 5)
                },
                
                isActive: true,
                isFeatured: Math.random() > 0.9, // 10% featured products
                publishedAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000) // Random date in last year
              };
              
              products.push(product);
              productCount++;
              
              // Batch insert every batchSize products
              if (products.length >= batchSize) {
                try {
                  await Product.insertMany(products, { ordered: false });
                  console.log(`     ✅ Batch inserted: ${productCount - batchSize + 1}-${productCount} (${((productCount/targetProducts)*100).toFixed(1)}%)`);
                  products.length = 0; // Clear array
                } catch (error) {
                  console.log(`     ⚠️ Batch warning: ${error.message.substring(0, 100)}...`);
                  products.length = 0; // Clear array and continue
                }
                
                // Small delay to prevent overwhelming the database
                await new Promise(resolve => setTimeout(resolve, 10));
              }
            }
          }
        }
      }
    }
    
    // Insert remaining products
    if (products.length > 0) {
      try {
        await Product.insertMany(products, { ordered: false });
        console.log(`✅ Inserted final batch: ${products.length} products`);
      } catch (error) {
        console.log(`⚠️ Final batch warning: ${error.message}`);
      }
    }
    
    // Get final count
    const finalCount = await Product.countDocuments();
    console.log(`\n🎉 Mass product generation completed!`);
    console.log(`📊 Total products in database: ${finalCount}`);
    console.log(`🛍️ Products span across ${categoryKeys.length} categories`);
    console.log(`💰 Price range: ₹500 - ₹4,00,000`);
    console.log(`🏷️ Includes variants, specifications, and ML features`);
    console.log(`📈 Products added this session: ${finalCount - existingCount}`);
    
  } catch (error) {
    console.error('❌ Mass product generation failed:', error);
    console.error('Stack trace:', error.stack);
  } finally {
    mongoose.connection.close();
  }
}

export { generateMassProducts };

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  generateMassProducts();
}