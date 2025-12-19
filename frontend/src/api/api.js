const API_BASE_URL = 'http://localhost:5000/api';

const getAuthToken = () => localStorage.getItem('token');

const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    },
    ...options
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

export const api = {
  // Auth
  login: async (email, password) => {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  },

  register: async (name, email, password, phone) => {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password, phone })
    });
  },

  // Products
  getProducts: async () => {
    return apiRequest('/products');
  },

  getProduct: async (id) => {
    return apiRequest(`/products/${id}`);
  },

  // Cart
  getCart: async () => {
    return apiRequest('/cart');
  },

  addToCart: async (productId, quantity) => {
    return apiRequest('/cart/add', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity })
    });
  },

  removeFromCart: async (productId) => {
    return apiRequest(`/cart/remove/${productId}`, {
      method: 'DELETE'
    });
  },

  // Orders
  createOrder: async (deliveryAddress) => {
    return apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify({ deliveryAddress })
    });
  },

  getOrders: async () => {
    return apiRequest('/orders');
  }
};