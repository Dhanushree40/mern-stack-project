import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { api } from '../api/api'
import './Cart.css'

const Cart = () => {
  const navigate = useNavigate()
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCart()
  }, [])

  const fetchCart = async () => {
    const token = localStorage.getItem('token')
    if (!token) {
      setLoading(false)
      return
    }

    try {
      const cart = await api.getCart()
      setCartItems(cart.items || [])
    } catch (error) {
      if (error.message.includes('401')) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/login')
      }
      console.error('Error fetching cart:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveItem = async (productId) => {
    try {
      await api.removeFromCart(productId)
      fetchCart()
    } catch (error) {
      alert('Error removing item: ' + error.message)
    }
  }

  const handlePlaceOrder = async () => {
    const token = localStorage.getItem('token')
    if (!token) {
      alert('Please login first')
      navigate('/login')
      return
    }

    const deliveryAddress = {
      street: '4th main, Whitefield',
      city: 'Bangalore',
      state: 'Karnataka',
      pincode: '560066'
    }

    try {
      const order = await api.createOrder(deliveryAddress)
      localStorage.setItem('lastOrderId', order._id)
      navigate('/order-confirmation')
    } catch (error) {
      alert('Error placing order: ' + error.message)
    }
  }

  if (loading) return <div>Loading cart...</div>

  const subtotal = cartItems.reduce((total, item) => total + (item.product?.price * item.quantity || 0), 0)
  const tax = subtotal * 0.02
  const totalAmount = subtotal + tax

  if (cartItems.length === 0) {
    return (
      <div className="cart empty-cart">
        <div className="container">
          <h1>Shopping Cart</h1>
          <div className="empty-cart-message">
            <p>Your cart is empty</p>
            <Link to="/products" className="btn btn-primary">Continue Shopping</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart">
      <div className="container">
        <div className="cart-header">
          <h1>Shopping Cart <span className="item-count">{cartItems.length} Items</span></h1>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            <div className="cart-table-header">
              <div>Product Details</div>
              <div>Subtotal</div>
              <div>Action</div>
            </div>

            {cartItems.map(item => (
              <div key={item.product?._id} className="cart-item">
                <div className="item-details">
                  <div className="item-image">
                    <img src={item.product?.image} alt={item.product?.name} className="cart-product-img" />
                  </div>
                  <div className="item-info">
                    <h3>{item.product?.name}</h3>
                    <p>Weight: {item.product?.weight}</p>
                    <div className="quantity-controls">
                      <span>Qty: {item.quantity}</span>
                    </div>
                  </div>
                </div>
                <div className="item-subtotal">
                  ₹{(item.product?.price * item.quantity).toFixed(0)}
                </div>
                <div className="item-action">
                  <button 
                    onClick={() => handleRemoveItem(item.product?._id)}
                    className="remove-btn"
                  >
                    ❌
                  </button>
                </div>
              </div>
            ))}

            <Link to="/products" className="continue-shopping">
              ← Continue Shopping
            </Link>
          </div>

          <div className="order-summary">
            <h2>Order Summary</h2>
            
            <div className="delivery-address">
              <h3>DELIVERY ADDRESS</h3>
              <p>4th main, Whitefield, Bangalore, Karnataka, India</p>
            </div>

            <div className="payment-method">
              <h3>PAYMENT METHOD</h3>
              <select className="payment-select">
                <option>Cash On Delivery</option>
                <option>Online Payment</option>
              </select>
            </div>

            <div className="price-breakdown">
              <div className="price-row">
                <span>Price</span>
                <span>₹{subtotal.toFixed(0)}</span>
              </div>
              <div className="price-row">
                <span>Shipping Fee</span>
                <span className="text-green">Free</span>
              </div>
              <div className="price-row">
                <span>Tax (2%)</span>
                <span>₹{tax.toFixed(1)}</span>
              </div>
              <div className="price-row total">
                <span>Total Amount:</span>
                <span>₹{totalAmount.toFixed(1)}</span>
              </div>
            </div>

            <button className="place-order-btn" onClick={handlePlaceOrder}>
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart