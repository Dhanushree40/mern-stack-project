import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './Header.css'

const Header = ({ cartCount, searchTerm, setSearchTerm }) => {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    if (token && userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    window.location.reload()
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">🛒</span>
            GreenCart
          </Link>
          
          <nav className="nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/products" className="nav-link">All Product</Link>
            {user && <Link to="/orders" className="nav-link">My Orders</Link>}
            {user ? (
              <div className="user-menu">
                <button onClick={handleLogout} className="logout-btn">Logout</button>
              </div>
            ) : (
              <Link to="/login" className="nav-link login-link">Login</Link>
            )}
          </nav>
          
          <div className="header-actions">
            <div className="search-box">
              <input 
                type="text" 
                placeholder="Search products" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="search-btn">🔍</button>
            </div>
            
            <Link to="/cart" className="cart-link">
              CART
              {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header