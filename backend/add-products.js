const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/grocery_app');

// Product Schema
const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  weight: String,
  image: String
});

const Product = mongoose.model('Product', productSchema);

// Sample products
const products = [
  { name: 'Carrot', category: 'Vegetables', price: 25, weight: '1/2kg', image: '/carrot.jpg' },
  { name: 'Beetroot', category: 'Vegetables', price: 30, weight: '1/2kg', image: '/beatroot.jpg' },
  { name: 'Potato', category: 'Vegetables', price: 20, weight: '1/2kg', image: '/potato.webp' },
  { name: 'Tomato', category: 'Vegetables', price: 30, weight: '1/2kg', image: '/tomato.webp' },
  { name: 'Mango', category: 'Fruits', price: 80, weight: '1/2kg', image: '/mango.jpg' },
  { name: 'Banana', category: 'Fruits', price: 30, weight: '1/2kg', image: '/normal_banana.jpg' },
  { name: 'Milk', category: 'Dairy', price: 50, weight: 'per liter', image: '/milk.jpg' },
  { name: 'Ghee', category: 'Dairy', price: 400, weight: '1liter', image: '/ghee.jpg' }
];

// Add products to database
async function addProducts() {
  try {
    await Product.deleteMany({}); // Clear existing
    await Product.insertMany(products);
    console.log('✅ Products added to database');
    process.exit(0);
  } catch (error) {
    console.log('❌ Error:', error);
    process.exit(1);
  }
}

addProducts();