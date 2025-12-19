import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';
import connectDB from './config/database.js';

dotenv.config();

const products = [
  { name: 'Mango', category: 'Fruits', price: 80, weight: '1/2kg', image: '/mango.jpg' },
  { name: 'Tomato', category: 'Vegetables', price: 30, weight: '1/2kg', image: '/tomato.webp' },
  { name: 'Brinjal', category: 'Vegetables', price: 25, weight: '1/2kg', image: '/brinjal.jpg' },
  { name: 'Banana', category: 'Fruits', price: 30, weight: '1/2kg', image: '/normal_banana.jpg' },
  { name: 'Red Banana', category: 'Fruits', price: 40, weight: '1/2kg', image: '/red_banana.jpg' },
  { name: 'Banana Flower', category: 'Vegetables', price: 20, weight: '1/2kg', image: '/banana_flower.jpg' },
  { name: 'Banana Stem', category: 'Vegetables', price: 15, weight: '1/2kg', image: '/banana_stem.jpg' },
  { name: 'Groundnut Oil', category: 'Oils', price: 120, weight: '1liter', image: '/cold-pressed-groundnut-oil.jpg' },
  { name: 'Sesame Oil', category: 'Oils', price: 200, weight: '1liter', image: '/sesamey-oil.jpg' },
  { name: 'Castor Oil', category: 'Oils', price: 180, weight: '1liter', image: '/velaku-ennai.jpg' },
  { name: 'Curd', category: 'Dairy', price: 30, weight: 'per cup', image: '/curd.jpg' },
  { name: 'Butter', category: 'Dairy', price: 120, weight: '1/2kg', image: '/butter.webp' },
  { name: 'Ghee', category: 'Dairy', price: 400, weight: '1liter', image: '/ghee.jpg' },
  { name: 'Milk', category: 'Dairy', price: 50, weight: 'per liter', image: '/milk.jpg' },
  { name: 'Coconut', category: 'Fruits', price: 20, weight: '1piece', image: '/coconut.jpg' },
  { name: 'Raw Groundnut', category: 'Nuts', price: 105, weight: '1/2kg', image: '/groundnut.jpg' },
  { name: 'Coconut Oil', category: 'Oils', price: 150, weight: '1liter', image: '/coconut-oil.jpg' }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();