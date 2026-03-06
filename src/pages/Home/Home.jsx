import React from 'react'
import './home.css'
import { Link } from 'react-router-dom'

function Home() {
  const [products, setProducts] = React.useState([])
  const [error, setError] = React.useState(null)
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    try{
       fetch('https://fakestoreapi.com/products')
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`)
        }
        return res.json()
      })
      .then(json => setProducts(json))
    }catch(error){
      console.error('Error fetching products:', error)
      setError('Failed to load products. Please try again later.')
    }finally{
      setLoading(false)
    }
   
  }, [])
  if (loading) {
    return <p className="loading">Loading products...</p>
  }
  const firstFourProducts = products.slice(0, 4)
  const productsElements = firstFourProducts.map(product => (

    <div key={product.id} className="product-card">
      <div className="image-wrapper">
        <img src={product.image} alt={product.title} />
      </div>

      <h2 className="product-title">
        {product.title.length > 50
          ? product.title.slice(0, 50) + "..."
          : product.title}
      </h2>

      <p className="product-category">{product.category}</p>

      <p className="product-price">${product.price}</p>
    </div>
    
  ))

  return (
    /**
     * home page that contains a hero section with a title, 
     * a subtitle, and a call-to-action button that links to the 
     * products page.
      - The hero section is styled with CSS to make it 
      visually appealing and to draw the user's attention to the call-to-action button.
     */
    
    <div className="home">
      {/* 🔥 Hero Section */}
      <section className="hero">
        <h1 className="hero-title">Welcome to NafaSugu</h1>
        <p className="hero-subtitle">
          Discover quality products at unbeatable prices.
        </p>
        <Link to="/products" className="hero-btn">
          Shop Now
        </Link>
      </section>

      {/* 🛍 Featured Section */}
      <section className="featured">
        <h2>Featured Products</h2>
        {productsElements}
      </section>

      {/* 💎 Why Choose Us */}
      <section className="why">
        <h2>Why Choose Us</h2>
        <div className="why-grid">
          <div>🚚 Fast Delivery</div>
          <div>🔒 Secure Payment</div>
          <div>💳 Easy Returns</div>
          <div>⭐ Trusted Quality</div>
        </div>
      </section>

    </div>
  )
}

export default Home
