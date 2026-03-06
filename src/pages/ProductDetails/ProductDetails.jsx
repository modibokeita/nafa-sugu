import React from 'react'
import './productDetails.css'
import { useParams } from 'react-router-dom'
function ProductDetails() {
    const { id } = useParams()
    const [product, setProduct] = React.useState(null)
  const [error, setError] = React.useState(null)
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    try{
       fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`)
        }
        return res.json()
      })
      .then(data => setProduct(data))
    }catch(error){
      console.error('Error fetching products:', error)
      setError('Failed to load products. Please try again later.')
    }finally{
      setLoading(false)
    }
   
  }, [id])

  if (loading) {
    return <p className="loading">Loading products...</p>
  }
  if (error){
        return <p className="error">{error}</p>
  }
  if (!product) {
    return <p className="error">Loading products...</p>
  }
  const message = `${product.title} - $${product.price}`
  return (
    <main className="product-list">
        <h1 className="page-title">Product Details</h1>

        <div className="product-card">
          <div className="image-wrapper">
              <img src={product.image} alt={product.title} />
          </div>
          <span>Name:</span>
          <h2 className="product-title">{product.title}</h2>
          <span>Category:</span>
          <p className="product-category">{product.category}</p>
          <span>Price:</span>
          <p className="product-price">${product.price}</p>
          <span>Description:</span>
          <p className="product-description">{product.description}</p>
          <a
                  href={`https://wa.me/22378229356?text=Hello,%20I%20want%20to%20order:%0A${message}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-detail-btn"
                  >
                  Order on WhatsApp
              </a>
        </div>
    </main>
)
  
}
  

export default ProductDetails
