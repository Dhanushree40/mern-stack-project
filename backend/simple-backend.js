const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Products data
const products = [
  { id: 1, name: 'Carrot', category: 'Vegetables', price: 25, weight: '1/2kg', image: '/carrot.jpg' },
  { id: 2, name: 'Beetroot', category: 'Vegetables', price: 30, weight: '1/2kg', image: '/beatroot.jpg' },
  { id: 3, name: 'Potato', category: 'Vegetables', price: 20, weight: '1/2kg', image: '/potato.webp' },
  { id: 4, name: 'Brinjal', category: 'Vegetables', price: 25, weight: '1/2kg', image: '/brinjal.jpg' },
  { id: 5, name: 'Tomato', category: 'Vegetables', price: 30, weight: '1/2kg', image: '/tomato.webp' },
  { id: 6, name: 'Mango', category: 'Fruits', price: 80, weight: '1/2kg', image: '/mango.jpg' },
  { id: 7, name: 'Banana', category: 'Fruits', price: 30, weight: '1/2kg', image: '/normal_banana.jpg' },
  { id: 8, name: 'Coconut', category: 'Fruits', price: 20, weight: '1piece', image: '/coconut.jpg' },
  { id: 9, name: 'Milk', category: 'Dairy', price: 50, weight: 'per liter', image: '/milk.jpg' },
  { id: 10, name: 'Ghee', category: 'Dairy', price: 400, weight: '1liter', image: '/ghee.jpg' }
];

let cart = [];
let orders = [];
let users = [];

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Grocery Delivery API Running' });
});

// Products
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  res.json(product || { error: 'Product not found' });
});

// Cart
app.get('/api/cart', (req, res) => {
  res.json({ items: cart });
});

app.post('/api/cart/add', (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = products.find(p => p.id === parseInt(productId));
  
  if (product) {
    const existing = cart.find(item => item.id === parseInt(productId));
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }
    res.json({ message: 'Added to cart', cart });
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

app.delete('/api/cart/clear', (req, res) => {
  cart = [];
  res.json({ message: 'Cart cleared' });
});

// Orders
app.post('/api/orders', (req, res) => {
  const order = {
    id: Date.now(),
    ...req.body,
    status: 'Order Placed',
    date: new Date().toLocaleDateString()
  };
  orders.push(order);
  cart = []; // Clear cart after order
  res.json({ message: 'Order placed', order });
});

app.get('/api/orders', (req, res) => {
  res.json(orders);
});

// Users
app.post('/api/auth/register', (req, res) => {
  const user = { id: Date.now(), ...req.body };
  users.push(user);
  res.json({ message: 'User registered', user });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  res.json(user ? { message: 'Login successful', user } : { error: 'Invalid credentials' });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});