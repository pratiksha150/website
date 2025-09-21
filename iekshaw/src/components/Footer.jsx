import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="modern-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img src="/logo.svg" alt="IEKSHAW Turbo Services logo" className="logo-img" />
              <div className="logo-text">
                <span className="company-name">IEKSHAW</span>
                <span className="company-tagline">Turbo Services</span>
              </div>
            </div>
            <p className="footer-description">
              Driven by Expertise, Powered by Trust. We deliver world-class engineering and IT solutions with precision and innovation.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">LinkedIn</a>
              <a href="#" className="social-link">Twitter</a>
              <a href="#" className="social-link">Facebook</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/turbo-services">Turbo Services</Link></li>
              <li><Link to="/it-services">IT Services</Link></li>
              <li><Link to="/training-academy">Training Academy</Link></li>
              <li><Link to="/scm">SCM</Link></li>
              <li><Link to="/manufacturing">Manufacturing</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Services</h3>
            <ul>
              <li><Link to="/turbo-services">Erection & Commissioning</Link></li>
              <li><Link to="/turbo-services">Maintenance & Overhauls</Link></li>
              <li><Link to="/it-services">Network Security</Link></li>
              <li><Link to="/it-services">Cybersecurity</Link></li>
              <li><Link to="/training-academy">Professional Training</Link></li>
              <li><Link to="/scm">Supply Chain Management</Link></li>
              <li><Link to="/manufacturing">Custom Fabrication</Link></li>
              <li><Link to="/manufacturing">Precision Machining</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Contact Info</h3>
            <div className="contact-info">
              <div className="contact-item">
                <h4>📍 Address</h4>
                <p>LINEA, SR NO. 65<br />
                HANDEWADI ROAD, HADAPSAR<br />
                PUNE 411028 (INDIA)</p>
              </div>
              <div className="contact-item">
                <h4>📧 Email</h4>
                <p>itsturboservices@gmail.com</p>
              </div>
              <div className="contact-item">
                <h4>🌐 Website</h4>
                <p>www.iekshaw-solutions.com</p>
              </div>
              <div className="contact-item">
                <h4>🏷️ Tagline</h4>
                <p>On time with accuracy!</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2025 IEKSHAW TURBO SERVICES PRIVATE LIMITED. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer