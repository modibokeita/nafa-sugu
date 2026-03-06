import React from 'react'
import './footer.css'

function Footer() {
  return (
    <footer className="footer">
      <h1 className="footer-logo">NafaSugu</h1>
      <p className="footer-copy">
        © {new Date().getFullYear()} NafaSugu. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer