import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Header from './components/Header'
import Home from './pages/Home'
import AllProducts from './pages/AllProducts'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Orders from './pages/Orders'
import AddressForm from './pages/AddressForm'
import Login from './pages/Login'
import OrderConfirmation from './pages/OrderConfirmation'
import { api } from './api/api'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const [cartCount, setCartCount] = useState(0)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const token = localStorage.getItem('token')
    setIsAuthenticated(!!token)
    if (token) {
      updateCartCount()
    }
    setLoading(false)
  }, [])

  const updateCartCount = async () => {
    try {
      const cart = await api.getCart()
      setCartCount(cart.items?.length || 0)
    } catch (error) {
      console.error('Error fetching cart count:', error)
      setCartCount(0)
    }
  }

  const ProtectedRoute = ({ children }) => {
    if (loading) return <div>Loading...</div>
    return isAuthenticated ? children : <Navigate to="/login" />
  }

  if (loading) return <div>Loading...</div>

  return (
    <Router>
      <div className="App">
        {isAuthenticated && <Header cartCount={cartCount} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />}
        <Routes>
          <Route path="/login" element={
            isAuthenticated ? <Navigate to="/" /> : <Login setIsAuthenticated={setIsAuthenticated} />
          } />
          <Route path="/" element={
            <ProtectedRoute><Home /></ProtectedRoute>
          } />
          <Route path="/products" element={
            <ProtectedRoute><AllProducts searchTerm={searchTerm} /></ProtectedRoute>
          } />
          <Route path="/product/:id" element={
            <ProtectedRoute><ProductDetail updateCartCount={updateCartCount} /></ProtectedRoute>
          } />
          <Route path="/cart" element={
            <ProtectedRoute><Cart updateCartCount={updateCartCount} /></ProtectedRoute>
          } />
          <Route path="/orders" element={
            <ProtectedRoute><Orders /></ProtectedRoute>
          } />
          <Route path="/address" element={
            <ProtectedRoute><AddressForm /></ProtectedRoute>
          } />
          <Route path="/order-confirmation" element={
            <ProtectedRoute><OrderConfirmation /></ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  )
}

export default App