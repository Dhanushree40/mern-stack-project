const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Sample products data
const products = [
  { id: 1, name: 'Carrot', category: 'Vegetables', price: 25, weight: '1/2kg', image: '/carrot.jpg' },
  { id: 2, name: 'Beetroot', category: 'Vegetables', price: 30, weight: '1/2kg', image: '/beatroot.jpg' },
  { id: 3, name: 'Potato', category: 'Vegetables', price: 20, weight: '1/2kg', image: '/potato.webp' },
  { id: 4, name: 'Brinjal', category: 'Vegetables', price: 25, weight: '1/2kg', image: '/brinjal.jpg' },
  { id: 5, name: 'Tomato', category: 'Vegetables', price: 30, weight: '1/2kg', image: '/tomato.webp' },
  { id: 6, name: 'Banana Flower', category: 'Vegetables', price: 20, weight: '1/2kg', image: '/banana_flower.jpg' },
  { id: 7, name: 'Banana Stem', category: 'Vegetables', price: 15, weight: '1/2kg', image: '/banana_stem.jpg' },
  { id: 8, name: 'Mango', category: 'Fruits', price: 80, weight: '1/2kg', image: '/mango.jpg' },
  { id: 9, name: 'Red Banana', category: 'Fruits', price: 40, weight: '1/2kg', image: '/red_banana.jpg' },
  { id: 10, name: 'Banana', category: 'Fruits', price: 30, weight: '1/2kg', image: '/normal_banana.jpg' },
  { id: 11, name: 'Coconut', category: 'Fruits', price: 20, weight: '1piece', image: '/coconut.jpg' },
  { id: 12, name: 'Raw Groundnut', category: 'Nuts', price: 105, weight: '1/2kg', image: '/groundnut.jpg' },
  { id: 13, name: 'Cow Milk', category: 'Dairy', price: 50, weight: 'per liter', image: '/milk.jpg' },
  { id: 14, name: 'Curd', category: 'Dairy', price: 30, weight: 'per cup', image: '/curd.jpg' },
  { id: 15, name: 'Butter', category: 'Dairy', price: 120, weight: '1/2kg', image: '/butter.webp' },
  { id: 16, name: 'Ghee', category: 'Dairy', price: 400, weight: '1liter', image: '/ghee.jpg' },
  { id: 17, name: 'Coconut Oil', category: 'Oils', price: 150, weight: '1liter', image: '/coconut-oil.jpg' },
  { id: 18, name: 'Groundnut Oil', category: 'Oils', price: 120, weight: '1liter', image: '/cold-pressed-groundnut-oil.jpg' },
  { id: 19, name: 'Sesame Oil', category: 'Oils', price: 200, weight: '1liter', image: '/sesamey-oil.jpg' },
  { id: 20, name: 'Castor Oil', category: 'Oils', price: 180, weight: '1liter', image: '/velaku-ennai.jpg' }
];

// Routes
app.get('/', (req, res) => {
  res.json({ message: '🛒 Grocery Delivery API is running!' });
});

app.get('/api/products', (req, res) => {
  res.json(products);
});

let cart = [];

app.get('/api/cart', (req, res) => {
  res.json({ items: cart });
});

app.post('/api/cart/add', (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = products.find(p => p.id === parseInt(productId));
  
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  
  const existingItem = cart.find(item => item.id === parseInt(productId));
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  
  res.json({ message: 'Item added to cart', cart });
});

app.delete('/api/cart/clear', (req, res) => {
  cart = [];
  res.json({ message: 'Cart cleared' });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📋 Test API: http://localhost:${PORT}/api/products`);
});