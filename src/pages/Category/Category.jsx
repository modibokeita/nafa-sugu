import React from 'react'
import { CartContext } from '../CartContext'
import { useParams, Link } from 'react-router-dom'
import "../ProductList/productList.css"
function Category() {
  let {products} = React.useContext(CartContext)

  const { categoryName } = useParams()
// If products is empty, try to load it from localStorage. This ensures that the category page can still display products even if the user refreshes the page or navigates directly to a category URL.
// Filter the products based on the category name obtained from the URL parameters. This creates a new array of products that belong to the specified category, which can then be displayed on the category page.
  products =
    products.length > 0
      ? products
      : JSON.parse(localStorage.getItem("products")) || [];

  const categoryMap = {
  men: "men's clothing",
  women: "women's clothing",
  electronics: "electronics",
  jewelery: "jewelery"
};
const message = products
  .map(item => `${item.title} - $${item.price}`)
  .join("%0A")
const filteredProducts = products.filter(
  (product) => product.category === categoryMap[categoryName]
);
const productsElements = filteredProducts.map(product => (
   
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
        <h1 className="page-title">{categoryMap[categoryName]}</h1>

        <div className="products-container">
          {productsElements}
        </div>
      </main>
  )
}

export default Category
