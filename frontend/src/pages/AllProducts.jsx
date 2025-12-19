import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { api } from '../api/api'
import './AllProducts.css'

const AllProducts = ({ searchTerm = '' }) => {
  const [allProducts, setAllProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const products = await api.getProducts()
        setAllProducts(products)
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const handleAddToCart = async (product) => {
    const token = localStorage.getItem('token')
    if (!token) {
      if (confirm('Please login to add items to cart. Go to login page?')) {
        window.location.href = '/login'
      }
      return
    }

    try {
      await api.addToCart(product._id, 1)
      alert('Added to cart!')
    } catch (error) {
      if (error.message.includes('401')) {
        alert('Session expired. Please login again.')
        localStorage.removeItem('token')
        window.location.href = '/login'
      } else {
        alert('Error adding to cart: ' + error.message)
      }
    }
  }
  
  const filteredProducts = searchTerm 
    ? allProducts.filter(product => product.name.toLowerCase().includes(searchTerm.toLowerCase()))
    : allProducts

  if (loading) return <div>Loading products...</div>

  return (
    <div className="all-products">
      <div className="container">
        <div className="page-header">
          <h1>All Products</h1>
        </div>
        
        {filteredProducts.length === 0 && searchTerm ? (
          <div className="no-products">
            <h3>No products found</h3>
            <p>Try searching for a different product</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map(product => (
            <div key={product._id} className="product-card">
              <Link to={`/product/${product._id}`} className="product-link">
                <div className="product-image">
                  <img src={product.image} alt={product.name} className="product-img" />
                </div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <div className="product-weight">
                    <span className="weight">{product.weight}</span>
                  </div>
                  <div className="product-price">
                    <span className="price">₹{product.price}</span>
                  </div>
                </div>
              </Link>
              <button 
                className="add-to-cart-btn"
                onClick={() => handleAddToCart(product)}
              >
                🛒 Add
              </button>
            </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default AllProducts