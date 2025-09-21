import { useState } from 'react'

function TurboServices() {
  const [activeTab, setActiveTab] = useState('services')

  const handleTabClick = (tab) => {
    setActiveTab(tab)
  }

  return (
    <div className="turbo-services-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Iekshaw TURBO SERVICES</h1>
            <p>On time with accuracy! - World-class service solutions through experts and precise engineering</p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="tab-navigation">
        <div className="container">
          <div className="tab-buttons">
            <button 
              className={`tab-btn ${activeTab === 'services' ? 'active' : ''}`}
              onClick={() => handleTabClick('services')}
            >
              Our Services
            </button>
            <button 
              className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => handleTabClick('products')}
            >
              Products Capability
            </button>
            <button 
              className={`tab-btn ${activeTab === 'partnership' ? 'active' : ''}`}
              onClick={() => handleTabClick('partnership')}
            >
              Client Partnership
            </button>
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="tab-content-section">
        <div className="container">
          {activeTab === 'services' && (
            <div className="tab-content">
              <div className="services-grid">
                <div className="service-card">
                  <div className="service-icon">⚙️</div>
                  <h3>Erection & Commissioning</h3>
                  <p>Professional installation and commissioning of turbo machinery and related equipment with precision and expertise.</p>
                </div>
                <div className="service-card">
                  <div className="service-icon">🔧</div>
                  <h3>Maintenance & Overhauls</h3>
                  <p>Comprehensive maintenance services and complete overhauls to ensure optimal performance and longevity.</p>
                </div>
                <div className="service-card">
                  <div className="service-icon">📦</div>
                  <h3>Spare Parts</h3>
                  <p>Genuine spare parts and components for all major turbo machinery brands with guaranteed quality.</p>
                </div>
                <div className="service-card">
                  <div className="service-icon">🏥</div>
                  <h3>Health Check Up</h3>
                  <p>Regular health monitoring and diagnostic services to prevent failures and optimize performance.</p>
                </div>
                <div className="service-card">
                  <div className="service-icon">🔄</div>
                  <h3>Modernizations & Upgrades</h3>
                  <p>Equipment modernization and performance upgrades to meet current standards and improve efficiency.</p>
                </div>
                <div className="service-card">
                  <div className="service-icon">⚡</div>
                  <h3>Energy Auditing Services</h3>
                  <p>Comprehensive energy audits to identify optimization opportunities and reduce operational costs.</p>
                </div>
                <div className="service-card">
                  <div className="service-icon">🎓</div>
                  <h3>Customer Training</h3>
                  <p>Specialized training programs for your team to ensure proper operation and maintenance of equipment.</p>
                </div>
                <div className="service-card">
                  <div className="service-icon">🕐</div>
                  <h3>24/7 Customer Care</h3>
                  <p>Round-the-clock support and emergency services to minimize downtime and ensure continuous operation.</p>
                </div>
                <div className="service-card">
                  <div className="service-icon">📊</div>
                  <h3>O&M Planning & Forecasting</h3>
                  <p>Strategic planning and forecasting for operations and maintenance to optimize costs and performance.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="tab-content">
              <div className="products-grid">
                <div className="product-category">
                  <h3>Core Products</h3>
                  <div className="product-list">
                    <div className="product-item">Turbines</div>
                    <div className="product-item">Compressors</div>
                    <div className="product-item">Blowers</div>
                    <div className="product-item">Pumps</div>
                    <div className="product-item">Gear Boxes</div>
                    <div className="product-item">Generators</div>
                    <div className="product-item">Motors</div>
                    <div className="product-item">Turbo-Auxiliaries</div>
                    <div className="product-item">Heat Exchangers</div>
                  </div>
                </div>
                <div className="product-category">
                  <h3>Manufacturing Capabilities</h3>
                  <ul>
                    <li>Heat Exchangers</li>
                    <li>Turbomachinery Foundation Bolts</li>
                    <li>Panels & Cabinets</li>
                    <li>Condensate Pots & Pneumatic Headers</li>
                    <li>Turbine Exhaust Ducts & Spools</li>
                    <li>Pipe End caps & Plastic Protections</li>
                    <li>Transition Piece for compressor duct</li>
                    <li>MS Sheet Laser Bending</li>
                    <li>Turbine/Compressor Anchor Plate</li>
                    <li>Die-Press & Forming Products</li>
                    <li>Precision Aluminium Machining</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'partnership' && (
            <div className="tab-content">
              <div className="partnership-content">
                <h3>Client's Partner for</h3>
                <div className="partnership-grid">
                  <div className="partnership-item">
                    <h4>Plant Operation</h4>
                    <p>Comprehensive support for efficient plant operations and optimization strategies.</p>
                  </div>
                  <div className="partnership-item">
                    <h4>Optimization</h4>
                    <p>Performance optimization solutions to maximize efficiency and reduce operational costs.</p>
                  </div>
                  <div className="partnership-item">
                    <h4>Inspection-Quality</h4>
                    <p>Rigorous quality inspection services to ensure compliance with industry standards.</p>
                  </div>
                  <div className="partnership-item">
                    <h4>Auditing</h4>
                    <p>Professional auditing services for equipment performance and operational efficiency.</p>
                  </div>
                  <div className="partnership-item">
                    <h4>Performance Validation</h4>
                    <p>Comprehensive testing and validation of equipment performance and capabilities.</p>
                  </div>
                  <div className="partnership-item">
                    <h4>Engineering</h4>
                    <p>Expert engineering support for design, analysis, and technical problem-solving.</p>
                  </div>
                  <div className="partnership-item">
                    <h4>Consultancy</h4>
                    <p>Strategic consultancy services for business growth and operational excellence.</p>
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

export default TurboServices
