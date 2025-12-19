import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {

  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">

            <div className="hero-text">
              <h1>Freshness with a story — grown, not manufactured 🌴</h1>
              <div className="hero-buttons">
                <Link to="/products" className="btn btn-primary">
                  Shop now
                </Link>
              </div>
            </div>

            <div className="hero-image">
              <div className="food-items" aria-label="Fresh vegetables and produce">
                🥕🥬🍅🥔🥒🌽
              </div>
            </div>

          </div>
        </div>
      </section>





    </div>
  )
}

export default Home
