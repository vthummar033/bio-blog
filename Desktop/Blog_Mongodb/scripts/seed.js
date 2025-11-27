require('dotenv').config();
const mongoose = require('mongoose');
const Post = require('../models/Post');
const connectDB = require('../config/db');

//those all below blogs are a dummy data for the blog for initial seeding of the database just for testing purposes
//so of by any chance database is destroyed or deleted then we can easily seed the database with this dummy data
//and after that we can easily add more blogs to the database just like i need 
//I change this dummy data as per my need and requirements.
const seedPosts = [
  // Text posts
  {
    title: 'Welcome to Bio Blog - A Journey Begins',
    contentType: 'text',
    content: 'This is the first post on our new blog platform. We are excited to share our thoughts, ideas, and experiences with you. This blog will cover a wide range of topics including technology, lifestyle, and personal reflections. Stay tuned for more engaging content!',
    tags: ['welcome', 'introduction', 'blog'],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
  },
  {
    title: 'The Art of Mindful Living in a Digital Age',
    contentType: 'text',
    content: 'In today\'s fast-paced digital world, finding moments of mindfulness can be challenging. This post explores practical strategies for incorporating mindfulness into your daily routine. From meditation techniques to digital detox practices, we\'ll cover various approaches to help you find balance and peace in your life. Remember, mindfulness is not about perfection, but about being present in each moment.',
    tags: ['mindfulness', 'wellness', 'lifestyle'],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
  },
  {
    title: 'Understanding Modern Web Development',
    contentType: 'text',
    content: 'Web development has evolved significantly over the years. From static HTML pages to dynamic single-page applications, the landscape continues to change. This comprehensive guide covers the fundamentals of modern web development, including JavaScript frameworks, server-side technologies, and best practices for building scalable applications. Whether you\'re a beginner or an experienced developer, there\'s something here for everyone.',
    tags: ['web development', 'technology', 'programming'],
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000), // 8 days ago
  },
  
  // Image posts
  {
    title: 'Beautiful Sunset Over the Mountains',
    contentType: 'image',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        alt: 'Sunset over mountain range',
        caption: 'A breathtaking sunset view from the mountain peak',
      },
      {
        url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800',
        alt: 'Mountain landscape at sunset',
        caption: 'The golden hour creates magical lighting',
      },
    ],
    tags: ['nature', 'photography', 'sunset'],
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
  },
  {
    title: 'Urban Architecture Photography Collection',
    contentType: 'image',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800',
        alt: 'Modern city skyline',
        caption: 'Contemporary urban architecture',
      },
    ],
    tags: ['architecture', 'urban', 'photography'],
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
  },
  {
    title: 'Wildlife Photography: Forest Creatures',
    contentType: 'image',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
        alt: 'Forest path',
        caption: 'A peaceful path through the forest',
      },
      {
        url: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=800',
        alt: 'Deer in forest',
        caption: 'Wildlife in their natural habitat',
      },
      {
        url: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800',
        alt: 'Forest stream',
        caption: 'Crystal clear water flowing through the woods',
      },
    ],
    tags: ['wildlife', 'nature', 'photography'],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
  },
  
  // Image + Text posts
  {
    title: 'Exploring Local Coffee Shops: A Photo Essay',
    contentType: 'image+text',
    content: 'This weekend, I embarked on a journey to explore the best coffee shops in our neighborhood. Each location had its unique charm and character. From minimalist modern spaces to cozy vintage cafes, the variety was impressive. The baristas were passionate about their craft, and the coffee was exceptional. Here are some photos from my adventure.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800',
        alt: 'Coffee cup on table',
        caption: 'Perfect latte art at the first stop',
      },
      {
        url: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800',
        alt: 'Coffee shop interior',
        caption: 'The cozy atmosphere of a local favorite',
      },
    ],
    tags: ['coffee', 'lifestyle', 'photography'],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
  },
  {
    title: 'Weekend Hiking Adventure: Trail Report',
    contentType: 'image+text',
    content: 'We set out early Saturday morning for a challenging 10-mile hike through the national park. The weather was perfect - clear skies and mild temperatures. The trail offered stunning views at every turn, and we encountered several wildlife species along the way. The highlight was reaching the summit just in time for lunch with a panoramic view of the valley below.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800',
        alt: 'Hiking trail',
        caption: 'The challenging but rewarding trail',
      },
      {
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        alt: 'Mountain summit view',
        caption: 'The breathtaking view from the top',
      },
    ],
    tags: ['hiking', 'adventure', 'nature'],
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
  },
  {
    title: 'Home Gardening: Spring Planting Guide',
    contentType: 'image+text',
    content: 'Spring is the perfect time to start your garden. This year, I\'ve decided to focus on vegetables and herbs. The key to successful gardening is proper soil preparation, adequate watering, and choosing the right plants for your climate zone. Here\'s what I\'ve planted so far, along with some tips for beginners.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800',
        alt: 'Garden plants',
        caption: 'Fresh seedlings ready to grow',
      },
    ],
    tags: ['gardening', 'spring', 'lifestyle'],
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000), // 9 days ago
  },
  
  // Link posts
  {
    title: 'Interesting Article on AI Development',
    contentType: 'link',
    link: {
      url: 'https://twitter.com/elonmusk',
      source: 'Twitter',
    },
    tags: ['AI', 'technology', 'news'],
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
  },
  {
    title: 'Check Out This Amazing Photography Portfolio',
    contentType: 'link',
    link: {
      url: 'https://x.com/nasa',
      source: 'X (Twitter)',
    },
    tags: ['photography', 'space', 'inspiration'],
    createdAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000), // 11 days ago
  },
];

const seed = async () => {
  try {
    await connectDB();
    
    // Check for --force flag
    const forceReset = process.argv.includes('--force');
    
    // Check if posts already exist
    const existingPostsCount = await Post.countDocuments();
    
    if (existingPostsCount > 0 && !forceReset) {
      console.log(`\n⚠️  Database already contains ${existingPostsCount} post(s).`);
      console.log('   Skipping seed to preserve your existing content.');
      console.log('   To force reset and seed again, run: npm run seed:force\n');
      process.exit(0);
    }
    
    if (forceReset && existingPostsCount > 0) {
      // Clear existing posts
      await Post.deleteMany({});
      console.log(`\n🗑️  Cleared ${existingPostsCount} existing post(s).`);
    }
    
    // Database is empty, proceed with seeding
    console.log('Seeding sample posts...\n');
    
    // Insert seed posts
    await Post.insertMany(seedPosts);
    console.log(`✅ Successfully seeded ${seedPosts.length} sample posts`);
    if (!forceReset) {
      console.log('   You can now start adding your own posts!\n');
    } else {
      console.log('   Database has been reset and seeded with sample data.\n');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seed();

