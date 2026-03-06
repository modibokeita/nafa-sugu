import React from 'react'
import './productList.css'

// context provides a way to pass data through the component tree without having to pass props down manually at every level.
import { CartContext } from '../CartContext'
import { Link } from 'react-router-dom'


function ProductList() {
  const [error, setError] = React.useState(null)
  const [loading, setLoading] = React.useState(true)

  const {setCart, products, setProducts} = React.useContext(CartContext)

  // set products in localStorage whenever products state changes. This ensures that the products data is persisted across page reloads and can be accessed by other components, such as the Category component, even if the user refreshes the page or navigates directly to a category URL.
  React.useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products))
  }, [products])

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
  const productsElements = products.map(product => (
   
    <div key={product.id} className="product-card">
      <div className="image-wrapper">
        <Link to={`/products/${product.id}`}>
          <img src={product.image} alt={product.title} />
        </Link>
      </div>

      <h2 className="product-title">
        {product.title.length > 50
          ? product.title.slice(0, 50) + "..."
          : product.title}
      </h2>

      <p className="product-category">{product.category}</p>

      <p className="product-price">${product.price}</p>

      <button className="add-btn" onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  
  ))
  // addToCart function that adds a product to the cart. It uses the setCart function from the CartContext to update the cart state with the new product.
  function addToCart(item) {
    setCart(prevCart => {
      // Check if the item is already in the cart
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id)
      if (existingItem) {
        // If the item is already in the cart, return the previous cart without adding it again
        return prevCart
      }
      // If the item is not in the cart, add it to the cart
      return [...prevCart, item]
    })
  }
  return (
      <main className="product-list">
        <h1 className="page-title">Our Products</h1>

        <div className="products-container">
          {productsElements}
        </div>
      </main>
  )
}

export default ProductList