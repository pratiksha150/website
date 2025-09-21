import { useState } from 'react'

function Manufacturing() {
  const [activeTab, setActiveTab] = useState('overview')

  const handleTabClick = (tab) => {
    setActiveTab(tab)
  }

  return (
    <div className="manufacturing-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Iekshaw MANUFACTURING</h1>
            <p>Cutting-edge technology with proven expertise for reliable, high-quality engineering solutions</p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="tab-navigation">
        <div className="container">
          <div className="tab-buttons">
            <button 
              className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => handleTabClick('overview')}
            >
              Manufacturing Overview
            </button>
            <button 
              className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => handleTabClick('products')}
            >
              Manufacturing Products
            </button>
            <button 
              className={`tab-btn ${activeTab === 'capabilities' ? 'active' : ''}`}
              onClick={() => handleTabClick('capabilities')}
            >
              Manufacturing Capabilities
            </button>
            <button 
              className={`tab-btn ${activeTab === 'quality' ? 'active' : ''}`}
              onClick={() => handleTabClick('quality')}
            >
              Quality & Standards
            </button>
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="tab-content-section">
        <div className="container">
          {activeTab === 'overview' && (
            <div className="tab-content">
              <div className="overview-content">
                <div className="content-card">
                  <h3>Manufacturing Excellence</h3>
                  <p>We combine cutting-edge technology with proven expertise to deliver reliable, high-quality engineering solutions for every project. With our sister organizations specialize in custom fabrication, advanced welding, laser cutting and CNC machining services designed to bring your ideas to life with accuracy and reliability.</p>
                </div>
                <div className="content-card">
                  <h3>Our Operations</h3>
                  <p>Our operations are guided by stringent quality standards, advanced technology. We maintain the highest standards of quality and precision in all our manufacturing processes, ensuring that every product meets or exceeds industry specifications.</p>
                </div>
                <div className="content-card">
                  <h3>Why Choose Iekshaw Manufacturing?</h3>
                  <ul>
                    <li>Advanced manufacturing technology</li>
                    <li>Experienced engineering team</li>
                    <li>Quality assurance programs</li>
                    <li>Custom fabrication capabilities</li>
                    <li>Precision machining services</li>
                    <li>On-time delivery commitment</li>
                    <li>Competitive pricing</li>
                    <li>Customer satisfaction guarantee</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="tab-content">
              <div className="products-content">
                <h3>Manufacturing Products</h3>
                <div className="products-grid">
                  <div className="product-category">
                    <h4>Heat Exchange Systems</h4>
                    <div className="product-list">
                      <div className="product-item">Heat Exchangers</div>
                      <div className="product-item">Condensate Pots & Pneumatic Headers</div>
                    </div>
                  </div>
                  <div className="product-category">
                    <h4>Foundation & Structural Components</h4>
                    <div className="product-list">
                      <div className="product-item">Turbomachinery Foundation Bolts</div>
                      <div className="product-item">Turbine/Compressor Anchor Plate</div>
                    </div>
                  </div>
                  <div className="product-category">
                    <h4>Enclosures & Panels</h4>
                    <div className="product-list">
                      <div className="product-item">Panels & Cabinets</div>
                    </div>
                  </div>
                  <div className="product-category">
                    <h4>Ducting & Piping Systems</h4>
                    <div className="product-list">
                      <div className="product-item">Turbine Exhaust Ducts & Spools</div>
                      <div className="product-item">Transition Piece for compressor duct</div>
                    </div>
                  </div>
                  <div className="product-category">
                    <h4>Protection & Accessories</h4>
                    <div className="product-list">
                      <div className="product-item">Pipe End caps & Plastic Protections</div>
                    </div>
                  </div>
                  <div className="product-category">
                    <h4>Precision Machining</h4>
                    <div className="product-list">
                      <div className="product-item">MS Sheet Laser Bending</div>
                      <div className="product-item">Die-Press & Forming Products</div>
                      <div className="product-item">Precision Aluminium Machining</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'capabilities' && (
            <div className="tab-content">
              <div className="capabilities-content">
                <h3>Manufacturing Capabilities</h3>
                <div className="capabilities-grid">
                  <div className="capability-card">
                    <div className="capability-icon">🔧</div>
                    <h4>Custom Fabrication</h4>
                    <p>Specialized custom fabrication services tailored to your specific requirements and specifications.</p>
                  </div>
                  <div className="capability-card">
                    <div className="capability-icon">⚡</div>
                    <h4>Advanced Welding</h4>
                    <p>State-of-the-art welding techniques and processes for various materials and applications.</p>
                  </div>
                  <div className="capability-card">
                    <div className="capability-icon">🔪</div>
                    <h4>Laser Cutting</h4>
                    <p>Precision laser cutting services for accurate and clean cuts on various materials.</p>
                  </div>
                  <div className="capability-card">
                    <div className="capability-icon">🤖</div>
                    <h4>CNC Machining</h4>
                    <p>Computer Numerical Control machining for high-precision components and parts.</p>
                  </div>
                  <div className="capability-card">
                    <div className="capability-icon">📐</div>
                    <h4>Precision Engineering</h4>
                    <p>Engineering solutions designed to bring your ideas to life with accuracy and reliability.</p>
                  </div>
                  <div className="capability-card">
                    <div className="capability-icon">⚙️</div>
                    <h4>Quality Control</h4>
                    <p>Comprehensive quality control processes to ensure every product meets our high standards.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'quality' && (
            <div className="tab-content">
              <div className="quality-content">
                <h3>Quality & Standards</h3>
                <div className="quality-grid">
                  <div className="quality-item">
                    <h4>Stringent Quality Standards</h4>
                    <p>Our operations are guided by stringent quality standards, advanced technology. We maintain the highest levels of quality control throughout our manufacturing processes.</p>
                  </div>
                  <div className="quality-item">
                    <h4>Advanced Technology</h4>
                    <p>We utilize cutting-edge manufacturing technology and equipment to ensure precision and efficiency in all our operations.</p>
                  </div>
                  <div className="quality-item">
                    <h4>Quality Assurance</h4>
                    <p>Comprehensive quality assurance programs that include inspection, testing, and validation at every stage of production.</p>
                  </div>
                  <div className="quality-item">
                    <h4>Certification Compliance</h4>
                    <p>All our manufacturing processes comply with relevant industry standards and certifications to ensure product reliability.</p>
                  </div>
                  <div className="quality-item">
                    <h4>Continuous Improvement</h4>
                    <p>We continuously improve our processes and quality systems to deliver better products and services to our customers.</p>
                  </div>
                  <div className="quality-item">
                    <h4>Customer Satisfaction</h4>
                    <p>Our commitment to quality ensures customer satisfaction and long-term partnerships with our clients.</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Manufacturing
