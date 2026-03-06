
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"
import Home from "./pages/Home/Home"
import ProductList from "./pages/ProductList/ProductList"
import React from 'react' 
import Cart from "./pages/Cart/Cart"
import { CartContext } from './pages/CartContext'
import ProductDetails from "./pages/ProductDetails/ProductDetails"
import Category from "./pages/Category/Category"

// import Login from "./pages/Login"
function App() {
  
  /**
   * The App component is the root component of the application. 
   * It uses the BrowserRouter component from react-router-dom 
   * to enable routing in the application. The Routes component is used 
   * to define the different routes in the application, and the Route 
   * component is used to define each individual route. 
   * The Layout component is used as a wrapper for all the routes, and 
   * it contains the Header and Footer components that are displayed on every page. 
   * The Home and ProductList components are rendered based on the current route.
   */
  const [cart, setCart] = React.useState([])
  const [products, setProducts] = React.useState([])
  return (
    <CartContext.Provider value={{cart, setCart, products, setProducts}}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<ProductList />} />
          <Route path="products/:id" element={<ProductDetails />} />
          <Route path="cart" element={<Cart />} />
          <Route path="products/category/:categoryName" element={<Category />} />
        </Route>
      </Routes>
     
    </BrowserRouter>
    </CartContext.Provider>
  )
}

export default App
