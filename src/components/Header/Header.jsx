import React from 'react'
import './header.css'
import { Link } from 'react-router-dom'
import { FaBars } from "react-icons/fa";
import { useState } from 'react';
import { FaShoppingCart } from "react-icons/fa";
import { CartContext } from '../../pages/CartContext'

function Header() {

    const {cart} = React.useContext(CartContext)
    /**
     * header component that contains the navigation links to the different pages of the application.
      - The component uses the Link component from react-router-dom to create the navigation links.
    */
    const [isOpen, setIsOpen] = useState(false);

  return (
    <header>
        <div className="header-nav">
            <Link to="/" className="nav-logo">NafaSugu</Link>
            <div className="cart-icon">
                <Link to='cart' className="nav-link">
                    <FaShoppingCart size={30} />
                </Link>
                <span className="cart-count">({cart.length})</span>
            </div>
            <FaBars
                className='menu-icon'
                size={30}
                style={{ cursor: "pointer" }}
                onClick={() => setIsOpen(!isOpen)}
            />
        </div>
       <nav className={`navbar ${isOpen ? "open" : ""}`}>
            <div className="navbar-links">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/products" className="nav-link">Products</Link>
                <Link to="/cart" className="nav-link">Cart</Link>
                <div className="category">
                    <span className="nav-link">Category &gt;</span>

                    <div className="category-links">
                        <Link to="/products/category/electronics">Electronics</Link>
                        <Link to="/products/category/jewelery">Jewelery</Link>
                        <Link to="/products/category/men">Men's Clothing</Link>
                        <Link to="/products/category/women">Women's Clothing</Link>
                    </div>
                </div>
            </div>
        </nav>
    </header>
  )
}

export default Header
