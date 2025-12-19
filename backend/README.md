# Grocery Delivery Backend

## Setup Instructions

1. **Install Dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Install MongoDB**
   - Download and install MongoDB Community Server
   - Start MongoDB service

3. **Environment Setup**
   - Update `.env` file with your MongoDB connection string
   - Change JWT_SECRET to a secure random string

4. **Seed Database**
   ```bash
   node seedData.js
   ```

5. **Start Server**
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Products
- GET `/api/products` - Get all products
- GET `/api/products/:id` - Get product by ID

### Cart
- GET `/api/cart` - Get user cart
- POST `/api/cart/add` - Add item to cart
- DELETE `/api/cart/remove/:productId` - Remove item from cart

### Orders
- POST `/api/orders` - Create new order
- GET `/api/orders` - Get user orders

Server runs on http://localhost:5000