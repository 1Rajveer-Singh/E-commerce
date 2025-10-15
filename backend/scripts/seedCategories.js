import mongoose from 'mongoose';
import Category from '../models/Category.js';

const categories = [
  {
    name: 'Smartphones',
    slug: 'smartphones',
    description: 'Latest smartphones from top brands with cutting-edge technology',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop',
    icon: '📱',
    isActive: true,
    sortOrder: 1
  },
  {
    name: 'Laptops',
    slug: 'laptops',
    description: 'High-performance laptops for work, gaming, and creativity',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop',
    icon: '💻',
    isActive: true,
    sortOrder: 2
  },
  {
    name: 'Audio',
    slug: 'audio',
    description: 'Premium headphones, earbuds, and audio equipment',
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop',
    icon: '🎧',
    isActive: true,
    sortOrder: 3
  },
  {
    name: 'Tablets',
    slug: 'tablets',
    description: 'Versatile tablets for productivity and entertainment',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop',
    icon: '📟',
    isActive: true,
    sortOrder: 4
  },
  {
    name: 'Smart Watches',
    slug: 'smart-watches',
    description: 'Fitness trackers and smartwatches for an active lifestyle',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    icon: '⌚',
    isActive: true,
    sortOrder: 5
  },
  {
    name: 'Gaming',
    slug: 'gaming',
    description: 'Gaming consoles, accessories, and peripherals',
    image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=400&h=400&fit=crop',
    icon: '🎮',
    isActive: true,
    sortOrder: 6
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    description: 'Cases, chargers, cables, and other essential accessories',
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=400&fit=crop',
    icon: '🔌',
    isActive: true,
    sortOrder: 7
  },
  {
    name: 'Smart Home',
    slug: 'smart-home',
    description: 'IoT devices and smart home automation products',
    image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=400&fit=crop',
    icon: '🏠',
    isActive: true,
    sortOrder: 8
  }
];

const seedCategories = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/elecxo', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing categories
    await Category.deleteMany({});
    console.log('Cleared existing categories');

    // Insert new categories
    const createdCategories = await Category.insertMany(categories);
    console.log(`Created ${createdCategories.length} categories:`);
    
    createdCategories.forEach(category => {
      console.log(`- ${category.name} (${category.slug})`);
    });

    console.log('Categories seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding categories:', error);
    process.exit(1);
  }
};

// Run the seeding function
seedCategories();