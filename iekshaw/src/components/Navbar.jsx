import { NavLink } from 'react-router-dom'
import { useState } from 'react'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="modern-nav">
      <div className="container">
        <div className="nav-content">
          <NavLink to="/" className="nav-logo">
            <img src="/logo.svg" alt="IEKSHAW Turbo Services logo" className="logo-img" />
            <div className="logo-text">
              <span className="company-name">IEKSHAW</span>
              <span className="company-tagline">Turbo Services</span>
            </div>
          </NavLink>
          
          <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <NavLink to="/" className="nav-link">Home</NavLink>
            
            <div className="nav-item dropdown">
              <a href="/about" className="nav-link">About</a>
              <div className="dropdown-content">
                <NavLink to="/about">Company Overview</NavLink>
                <NavLink to="/about">Mission & Vision</NavLink>
                <NavLink to="/about">Organizational Structure</NavLink>
                <NavLink to="/about">Core Values</NavLink>
              </div>
            </div>
            
            <div className="nav-item dropdown">
              <a href="#" className="nav-link">Services</a>
              <div className="dropdown-content">
                <NavLink to="/turbo-services">Turbo Services</NavLink>
                <NavLink to="/it-services">IT Services</NavLink>
                <NavLink to="/training-academy">Training Academy</NavLink>
                <NavLink to="/scm">SCM</NavLink>
                <NavLink to="/manufacturing">Manufacturing</NavLink>
              </div>
            </div>
            
            <NavLink to="/contact" className="nav-link">Contact</NavLink>
          </nav>
          
          <div className="nav-actions">
            <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <span></span>
              <span></span>
              <span></span>
            </button>
            <NavLink to="/contact" className="cta-btn">Let's Talk</NavLink>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar