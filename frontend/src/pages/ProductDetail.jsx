import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import './ProductDetail.css'

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams()
  const [showAddedMessage, setShowAddedMessage] = useState(false)
  
  const products = [
    { id: 1, name: 'Mango', category: 'Fruits', price: 80, weight: '1/2kg', image: '/mango.jpg' },
    { id: 4, name: 'Banana', category: 'Fruits', price: 25, weight: '1/2kg', image: '/normal_banana.jpg' },
    { id: 5, name: 'Red Banana', category: 'Fruits', price: 50, weight: '1/2kg', image: '/red_banana.jpg' },
    { id: 15, name: 'Coconut', category: 'Fruits', price: 20, weight: '1pcs', image: '/coconut.jpg' },
    { id: 2, name: 'Tomato', category: 'Vegetables', price: 30, weight: '1/2kg', image: '/tomato.webp' },
    { id: 3, name: 'Brinjal', category: 'Vegetables', price: 25, weight: '1/2kg', image: '/brinjal.jpg' },
    { id: 6, name: 'Banana Flower', category: 'Vegetables', price: 20, weight: '1pcs', image: '/banana_flower.jpg' },
    { id: 7, name: 'Banana Stem', category: 'Vegetables', price: 15, weight: '1 stem', image: '/banana_stem.jpg' },
    { id: 16, name: 'Raw Groundnut', category: 'Nuts', price: 105, weight: '1/2kg', image: '/groundnut.jpg' },
    { id: 11, name: 'Curd', category: 'Dairy', price: 30, weight: 'per cup', image: '/curd.jpg' },
    { id: 12, name: 'Butter', category: 'Dairy', price: 120, weight: '1/2kg', image: '/butter.webp' },
    { id: 13, name: 'Ghee', category: 'Dairy', price: 400, weight: '1liter', image: '/ghee.jpg' },
    { id: 14, name: 'Milk', category: 'Dairy', price: 50, weight: 'per liter', image: '/milk.jpg' },
    { id: 8, name: 'Groundnut Oil', category: 'Oils', price: 250, weight: '1liter', image: '/cold-pressed-groundnut-oil.jpg' },
    { id: 9, name: 'Sesame Oil', category: 'Oils', price: 300, weight: '1liter', image: '/sesamey-oil.jpg' },
    { id: 10, name: 'Castor Oil', category: 'Oils', price: 400, weight: '1liter', image: '/velaku-ennai.jpg' },
    { id: 17, name: 'Coconut Oil', category: 'Oils', price: 220, weight: '1liter', image: '/coconut-oil.jpg' }
  ]
  
  const product = products.find(p => p.id === parseInt(id)) || products[0]
  
  if (!product) return <div className="error">Product not found</div>

  const handleAddToCart = () => {
    addToCart(product)
    setShowAddedMessage(true)
    setTimeout(() => setShowAddedMessage(false), 2000)
  }



  return (
    <div className="product-detail">
      {showAddedMessage && (
        <div className="added-message">
          ✅ Added to Cart
        </div>
      )}
      
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Home</Link> / <Link to="/products">Products</Link> / <Link to="/products">{product.category}</Link> / <span className="text-green">{product.name}</span>
        </div>

        <div className="product-detail-content">
          <div className="product-images">
            <div className="main-image">
              <img src={product.image} alt={product.name} className="product-img-large" />
            </div>
            <div className="thumbnail">
              <img src={product.image} alt={product.name} className="product-img-small" />
            </div>
          </div>

          <div className="product-info">
            <h1 className="product-title">{product.name}</h1>
            <div className="product-rating">
              <span className="stars">⭐⭐⭐⭐⭐</span>
              <span className="rating-count">(4.5)</span>
            </div>
            
            <div className="price-section">
              <div className="current-price">MRP: ₹{product.price}</div>
              <div className="weight">Weight: {product.weight || '1 kg'}</div>
              <div className="price-note">(Inclusive of all taxes)</div>
            </div>

            <div className="about-product">
              <h3>About Product</h3>
              <ul>
                <li>Fresh {product.category.toLowerCase()}</li>
                <li>High quality organic produce</li>
              </ul>
            </div>

            <div className="action-buttons">
              <button className="btn btn-secondary add-to-cart" onClick={handleAddToCart}>Add to Cart</button>
              <button className="btn btn-primary buy-now" onClick={handleAddToCart}>Buy now</button>
            </div>
          </div>
        </div>


      </div>
    </div>
  )
}

export default ProductDetail