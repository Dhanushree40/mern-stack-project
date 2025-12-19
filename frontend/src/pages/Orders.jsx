import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api/api'
import './Orders.css'

const Orders = () => {
  const [user, setUser] = useState(null)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetchOrders()
    
    // Listen for storage changes (when user logs in)
    const handleStorageChange = () => {
      const token = localStorage.getItem('token')
      if (token) {
        fetchOrders()
      }
    }
    
    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const fetchOrders = async () => {
    const token = localStorage.getItem('token')
    if (!token) {
      alert('Please login to view orders')
      navigate('/login')
      return
    }

    try {
      const userOrders = await api.getOrders()
      setOrders(userOrders)
    } catch (error) {
      if (error.message.includes('401')) {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/login')
      } else {
        console.error('Error fetching orders:', error)
      }
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="loading">Loading your orders...</div>

  if (orders.length === 0) {
    return (
      <div className="orders empty-orders">
        <div className="container">
          <h1>My Orders</h1>
          <div className="empty-message">
            <p>You haven't placed any orders yet</p>
            <button onClick={() => navigate('/products')} className="btn btn-primary">
              Start Shopping
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="orders">
      <div className="container">
        <h1>My Orders</h1>
        <div className="orders-list">
          {orders.map(order => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <h3>Order #{order._id.slice(-8)}</h3>
                  <p className="order-date">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="order-status">
                  <span className={`status ${order.status}`}>{order.status}</span>
                  <p className="order-total">₹{order.totalAmount}</p>
                </div>
              </div>
              
              <div className="order-items">
                {order.items.map(item => (
                  <div key={item._id} className="order-item">
                    <img src={item.product?.image} alt={item.product?.name} className="order-item-image" />
                    <div className="item-details">
                      <h4>{item.product?.name}</h4>
                      <p>Qty: {item.quantity} × ₹{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="delivery-address">
                <h4>Delivery Address:</h4>
                <p>{order.deliveryAddress.street}, {order.deliveryAddress.city}, {order.deliveryAddress.state} - {order.deliveryAddress.pincode}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Orders