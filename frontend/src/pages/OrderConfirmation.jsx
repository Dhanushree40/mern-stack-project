import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './OrderConfirmation.css'

const OrderConfirmation = () => {
  const [orderDetails, setOrderDetails] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const lastOrder = localStorage.getItem('lastOrderId')
    if (lastOrder) {
      setOrderDetails({
        orderId: lastOrder,
        status: 'Confirmed',
        estimatedDelivery: '1-3 hours',
        date: new Date().toLocaleDateString()
      })
      // Don't remove immediately, keep for page refresh
      setTimeout(() => {
        localStorage.removeItem('lastOrderId')
      }, 5000)
    } else {
      navigate('/orders')
    }
  }, [navigate])

  if (!orderDetails) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="order-confirmation">
      <div className="container">
        <div className="confirmation-card">
          <div className="success-icon">
            <div className="checkmark">✓</div>
          </div>
          
          <h1>Order Confirmed!</h1>
          <p className="success-message">Thank you for your order. Your order has been placed successfully.</p>
          
          <div className="order-details">
            <div className="detail-row">
              <span className="label">Order ID:</span>
              <span className="value">#{orderDetails.orderId.slice(-8)}</span>
            </div>
            <div className="detail-row">
              <span className="label">Order Date:</span>
              <span className="value">{orderDetails.date}</span>
            </div>
            <div className="detail-row">
              <span className="label">Status:</span>
              <span className="value status-confirmed">{orderDetails.status}</span>
            </div>
            <div className="detail-row">
              <span className="label">Estimated Delivery:</span>
              <span className="value">{orderDetails.estimatedDelivery}</span>
            </div>
          </div>

          <div className="delivery-info">
            <h3>📦 What's Next?</h3>
            <ul>
              <li>Your order is being prepared</li>
              <li>You'll receive updates via SMS/Email</li>
              <li>Our delivery partner will contact you</li>
              <li>Expected delivery within {orderDetails.estimatedDelivery}</li>
            </ul>
          </div>

          <div className="action-buttons">
            <Link to="/orders" className="btn btn-primary">
              View My Orders
            </Link>
            <Link to="/products" className="btn btn-secondary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderConfirmation