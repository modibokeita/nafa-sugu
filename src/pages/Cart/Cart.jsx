import React from 'react'
import './cart.css'
import { CartContext } from '../CartContext'

function Cart() {
    const {cart} = React.useContext(CartContext)
    const message = cart
  .map(item => `${item.title} - $${item.price}`)
  .join("%0A")
    const productsElements = cart.map(product => (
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
      <a
            href={`https://wa.me/22378229356?text=Hello,%20I%20want%20to%20order:%0A${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
            >
            Order on WhatsApp
        </a>
    </div>
  ))
  return (
    <main className="product-list">
        {cart.length > 0 ? <h1 className="page-title">Your Cart</h1> 
        : <p className="empty-cart">Your cart is currently empty.</p>}
        <div className="products-container">
          {productsElements}
        </div>
    </main>


  )
}

export default Cart
