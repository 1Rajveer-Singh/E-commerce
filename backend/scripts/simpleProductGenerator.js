import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
import Category from '../models/Category.js';

// Load environment variables
dotenv.config();

// Simple product templates
const PRODUCTS_TEMPLATE = [
  // Smartphones
  { name: 'Samsung Galaxy S24 Ultra Premium', brand: 'Samsung', category: 'Smartphones', basePrice: 129900, salePrice: 119900 },
  { name: 'iPhone 15 Premium', brand: 'Apple', category: 'Smartphones', basePrice: 89900, salePrice: 79900 },
  { name: 'OnePlus 12 Pro Premium', brand: 'OnePlus', category: 'Smartphones', basePrice: 64900, salePrice: 59900 },
  { name: 'Xiaomi 14 Ultra Premium', brand: 'Xiaomi', category: 'Smartphones', basePrice: 79900, salePrice: 69900 },
  { name: 'Google Pixel 8 Pro Premium', brand: 'Google Pixel', category: 'Smartphones', basePrice: 106900, salePrice: 94900 },
  
  // Laptops  
  { name: 'Dell XPS 15 Premium', brand: 'Dell', category: 'Laptops', basePrice: 189900, salePrice: 169900 },
  { name: 'HP Spectre x360 Premium', brand: 'HP', category: 'Laptops', basePrice: 159900, salePrice: 139900 },
  { name: 'Lenovo ThinkPad X1 Carbon Premium', brand: 'Lenovo', category: 'Laptops', basePrice: 179900, salePrice: 159900 },
  { name: 'Asus ZenBook Pro 15 Premium', brand: 'Asus', category: 'Laptops', basePrice: 149900, salePrice: 129900 },
  { name: 'MacBook Air M2 Premium', brand: 'Apple', category: 'Laptops', basePrice: 134900, salePrice: 119900 },
  
  // Audio
  { name: 'Sony WH-1000XM5 Premium', brand: 'Sony', category: 'Audio', basePrice: 34900, salePrice: 29900 },
  { name: 'Bose QuietComfort 45 Premium', brand: 'Bose', category: 'Audio', basePrice: 32900, salePrice: 27900 },
  { name: 'JBL Charge 5 Premium', brand: 'JBL', category: 'Audio', basePrice: 16900, salePrice: 14900 },
  { name: 'Sennheiser Momentum 4 Premium', brand: 'Sennheiser', category: 'Audio', basePrice: 37900, salePrice: 32900 },
  { name: 'boAt Airdopes 800 Premium', brand: 'boAt', category: 'Audio', basePrice: 8900, salePrice: 7900 }
];

const VARIANTS = [
  'Pro', 'Max', 'Ultra', 'Plus', 'Lite', 'Standard', 'Advanced', 'Elite', 'Special Edition',
  'Limited Edition', 'Gaming Edition', 'Creator Edition', 'Business Edition'
];

const COLORS = ['Black', 'White', 'Blue', 'Red', 'Green', 'Purple', 'Gold', 'Silver', 'Rose Gold'];
const STORAGE_OPTIONS = ['64GB', '128GB', '256GB', '512GB', '1TB'];

// Generate ML features
function generateMLFeatures() {
  return {
    popularityScore: Math.random(),
    trendingScore: Math.random(),
    qualityScore: Math.random() * 0.3 + 0.7,
    priceCompetitiveness: Math.random(),
    customerSatisfaction: Math.random() * 0.4 + 0.6,
    churnRisk: Math.random() * 0.3,
    crossSellPotential: Math.random(),
    segmentAffinity: [
      { segment: 'new_customers', affinityScore: Math.random() },
      { segment: 'loyal_customers', affinityScore: Math.random() },
      { segment: 'champions', affinityScore: Math.random() }
    ],
    featureVector: Array.from({ length: 50 }, () => Math.random() * 2 - 1)
  };
}

async function generateProductsBatch() {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/elecxo_db';
    await mongoose.connect(uri);
    console.log('✅ Connected to database');

    // Get categories
    const categories = await Category.find();
    const categoryMap = {};
    categories.forEach(cat => {
      categoryMap[cat.name] = cat._id;
    });

    console.log('📂 Available categories:', Object.keys(categoryMap));

    let totalGenerated = 0;
    const batchSize = 25;

    // Generate products in batches
    for (let batch = 0; batch < 400; batch++) { // 400 batches × 25 products = 10,000 products
      const products = [];
      
      console.log(`\n📦 Generating Batch ${batch + 1}/400...`);

      for (let i = 0; i < batchSize; i++) {
        const template = PRODUCTS_TEMPLATE[Math.floor(Math.random() * PRODUCTS_TEMPLATE.length)];
        const variant = VARIANTS[Math.floor(Math.random() * VARIANTS.length)];
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];
        
        const productName = `${template.name} ${variant} ${color}`;
        const slug = productName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const sku = `${template.brand.replace(/\s+/g, '').toUpperCase()}-${variant.replace(/\s+/g, '').toUpperCase()}-${color.replace(/\s+/g, '').toUpperCase()}-${Date.now()}-${totalGenerated}`;
        
        // Price variations
        const priceVariation = 0.8 + Math.random() * 0.4; // 80% to 120% of base price
        const basePrice = Math.round(template.basePrice * priceVariation);
        const salePrice = Math.round(template.salePrice * priceVariation);

        const product = {
          name: productName,
          slug: `${slug}-${batch}-${i}`,
          description: `Experience premium quality with the ${productName}. Featuring advanced technology, superior build quality, and exceptional performance for the modern Indian consumer.`,
          sku,
          basePrice,
          salePrice,
          category: categoryMap[template.category] || categories[0]._id,
          brand: template.brand,
          images: [
            {
              url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500',
              alt: `${productName} image 1`,
              isPrimary: true
            }
          ],
          stock: Math.floor(Math.random() * 100) + 20,
          specifications: [
            { name: 'Color', value: color },
            { name: 'Brand', value: template.brand },
            { name: 'Warranty', value: '1 Year' },
            { name: 'Made In', value: 'India' }
          ],
          tags: [template.category.toLowerCase(), template.brand.toLowerCase(), variant.toLowerCase(), 'indian-market'],
          
          // Analytics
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
          
          mlFeatures: generateMLFeatures(),
          
          averageRating: Math.random() * 2 + 3,
          numReviews: Math.floor(Math.random() * 200),
          ratingBreakdown: {
            5: Math.floor(Math.random() * 100),
            4: Math.floor(Math.random() * 50),
            3: Math.floor(Math.random() * 20),
            2: Math.floor(Math.random() * 10),
            1: Math.floor(Math.random() * 5)
          },
          
          isActive: true,
          isFeatured: Math.random() > 0.95,
          publishedAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000)
        };

        products.push(product);
        totalGenerated++;
      }

      // Insert batch
      try {
        await Product.insertMany(products, { ordered: false });
        console.log(`   ✅ Batch ${batch + 1} completed (${totalGenerated} total products)`);
      } catch (error) {
        console.log(`   ⚠️ Batch ${batch + 1} warning: ${error.message.substring(0, 50)}...`);
      }

      // Progress update every 20 batches
      if ((batch + 1) % 20 === 0) {
        const progress = ((batch + 1) / 400 * 100).toFixed(1);
        console.log(`\n📊 Progress: ${progress}% (${totalGenerated} products generated)`);
      }
    }

    // Final count
    const finalCount = await Product.countDocuments();
    console.log(`\n🎉 Mass generation completed!`);
    console.log(`📊 Total products in database: ${finalCount}`);
    console.log(`🚀 Products generated this session: ${totalGenerated}`);

  } catch (error) {
    console.error('❌ Generation failed:', error);
  } finally {
    mongoose.connection.close();
  }
}

generateProductsBatch();