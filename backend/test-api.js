// Simple API testing script
// Run this after starting the server to test basic functionality

const baseURL = 'http://localhost:5000/api';

// Test functions
const testAPI = async () => {
  console.log('🧪 Testing Grocery Delivery API...\n');

  try {
    // Test 1: Get all products
    console.log('1. Testing GET /api/products');
    const productsResponse = await fetch(`${baseURL}/products`);
    const products = await productsResponse.json();
    console.log(`✅ Products fetched: ${products.length} items\n`);

    // Test 2: Register a user
    console.log('2. Testing POST /api/auth/register');
    const registerData = {
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      password: 'password123',
      phone: '1234567890'
    };

    const registerResponse = await fetch(`${baseURL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(registerData)
    });

    if (registerResponse.ok) {
      const registerResult = await registerResponse.json();
      console.log('✅ User registered successfully');
      console.log(`Token: ${registerResult.token.substring(0, 20)}...\n`);

      // Test 3: Get user profile
      console.log('3. Testing GET /api/auth/profile');
      const profileResponse = await fetch(`${baseURL}/auth/profile`, {
        headers: {
          'Authorization': `Bearer ${registerResult.token}`
        }
      });

      if (profileResponse.ok) {
        const profile = await profileResponse.json();
        console.log(`✅ Profile fetched: ${profile.firstName} ${profile.lastName}\n`);
      }

      // Test 4: Add item to cart
      if (products.length > 0) {
        console.log('4. Testing POST /api/cart/add');
        const cartData = {
          productId: products[0]._id,
          quantity: 2
        };

        const cartResponse = await fetch(`${baseURL}/cart/add`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${registerResult.token}`
          },
          body: JSON.stringify(cartData)
        });

        if (cartResponse.ok) {
          const cart = await cartResponse.json();
          console.log(`✅ Item added to cart: ${cart.items.length} items\n`);
        }
      }

    } else {
      const error = await registerResponse.json();
      console.log(`⚠️ Registration failed: ${error.message}\n`);
    }

    console.log('🎉 API testing completed!');

  } catch (error) {
    console.error('❌ API test failed:', error.message);
  }
};

// Run tests if server is running
testAPI();