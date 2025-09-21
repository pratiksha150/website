import { useState } from 'react'

function SCM() {
  const [activeTab, setActiveTab] = useState('overview')

  const handleTabClick = (tab) => {
    setActiveTab(tab)
  }

  return (
    <div className="scm-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Iekshaw CATEGORY MANAGEMENT</h1>
            <p>World's most trusted and innovative supply chain partner, delivering exceptional value</p>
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
              SCM Overview
            </button>
            <button 
              className={`tab-btn ${activeTab === 'engineering' ? 'active' : ''}`}
              onClick={() => handleTabClick('engineering')}
            >
              Engineering Equipments
            </button>
            <button 
              className={`tab-btn ${activeTab === 'construction' ? 'active' : ''}`}
              onClick={() => handleTabClick('construction')}
            >
              Construction Material
            </button>
            <button 
              className={`tab-btn ${activeTab === 'retail' ? 'active' : ''}`}
              onClick={() => handleTabClick('retail')}
            >
              Retail & Fashion
            </button>
            <button 
              className={`tab-btn ${activeTab === 'benefits' ? 'active' : ''}`}
              onClick={() => handleTabClick('benefits')}
            >
              Client Benefits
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
                  <h3>Supply Chain Management Excellence</h3>
                  <p>We identify opportunities to streamline processes, minimize waste, and secure favorable rates, directly impacting your bottom line. We help our customers to identify cost effective, reliable source of critical machinery like Turbines, Aerospace components, Compressors, Pumps etc.</p>
                </div>
                <div className="content-card">
                  <h3>Global Network</h3>
                  <p>A vast network industry networks across various regions globally, with dedicated teams on the ground and various business alignments with key manufacturers and stockiest. Growing Hubs for High-Tech: Our presence at Cities like Bangalore, Hyderabad, and Pune have emerged as major hubs for electronics, IT hardware, and even aerospace components.</p>
                </div>
                <div className="content-card">
                  <h3>SCM Capabilities</h3>
                  <div className="capabilities-grid">
                    <div className="capability-item">
                      <h4>Cost Optimization</h4>
                      <p>Strategic sourcing to reduce costs while maintaining quality</p>
                    </div>
                    <div className="capability-item">
                      <h4>Diverse Industrial Base</h4>
                      <p>Extensive network across multiple industrial sectors</p>
                    </div>
                    <div className="capability-item">
                      <h4>Manufacturing Capabilities</h4>
                      <p>Direct access to manufacturing partners and suppliers</p>
                    </div>
                    <div className="capability-item">
                      <h4>Scalable & Flexible</h4>
                      <p>Adaptable solutions that scale with your business needs</p>
                    </div>
                    <div className="capability-item">
                      <h4>Skilled Workforce</h4>
                      <p>Expert team with deep industry knowledge</p>
                    </div>
                    <div className="capability-item">
                      <h4>Global Reach, Local Expertise</h4>
                      <p>Worldwide presence with local market understanding</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'engineering' && (
            <div className="tab-content">
              <div className="category-content">
                <h3>Engineering Equipments</h3>
                <div className="products-grid">
                  <div className="product-item">Turbines</div>
                  <div className="product-item">Compressors</div>
                  <div className="product-item">Centrifugal & Gear Pumps</div>
                  <div className="product-item">Gear Box</div>
                  <div className="product-item">Bearings</div>
                  <div className="product-item">Blowers & Fans</div>
                  <div className="product-item">Lube oil System</div>
                  <div className="product-item">Heat Exchangers</div>
                  <div className="product-item">Chillers</div>
                </div>
                <div className="category-description">
                  <p>We provide comprehensive sourcing solutions for all types of engineering equipment, ensuring quality, reliability, and cost-effectiveness. Our extensive network of suppliers and manufacturers allows us to source the best equipment for your specific requirements.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'construction' && (
            <div className="tab-content">
              <div className="category-content">
                <h3>Construction Material</h3>
                <div className="products-grid">
                  <div className="product-item">CS/SS ERW & Seamless Pipes</div>
                  <div className="product-item">Pipe Fittings & Flanges</div>
                  <div className="product-item">Manual Valves</div>
                  <div className="product-item">Control Valves</div>
                  <div className="product-item">Earthing Strips-Gl/Cu</div>
                  <div className="product-item">Lube Oil-ISO VG46,68</div>
                  <div className="product-item">Steam sealing paste</div>
                  <div className="product-item">Anti Rust Paints</div>
                  <div className="product-item">Construction steel</div>
                </div>
                <div className="category-description">
                  <p>Our construction material sourcing covers all essential components for industrial and commercial construction projects. We ensure compliance with industry standards and provide materials that meet your project specifications and timelines.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'retail' && (
            <div className="tab-content">
              <div className="category-content">
                <h3>Retail and Fashion</h3>
                <div className="products-grid">
                  <div className="product-item">Customized Apparel</div>
                  <div className="product-item">Customized fashion Brand</div>
                  <div className="product-item">Seasonal Wear</div>
                  <div className="product-item">T-Shirts</div>
                  <div className="product-item">Cosmetics & Jewelry</div>
                  <div className="product-item">Organic Products</div>
                  <div className="product-item">Handbags</div>
                  <div className="product-item">Footwear</div>
                </div>
                <div className="category-description">
                  <p>We offer comprehensive sourcing solutions for retail and fashion industry, from customized apparel to accessories. Our network includes manufacturers who can provide high-quality products that meet your brand requirements and market demands.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'benefits' && (
            <div className="tab-content">
              <div className="benefits-content">
                <h3>Client Benefits</h3>
                <div className="benefits-grid">
                  <div className="benefit-item">
                    <h4>Cost Reduction</h4>
                    <p>We identify opportunities to streamline processes, minimize waste, and secure favorable rates, directly impacting your bottom line.</p>
                  </div>
                  <div className="benefit-item">
                    <h4>Reliable Sourcing</h4>
                    <p>We help our customers to identify cost effective, reliable source of critical machinery like Turbines, Aerospace components, Compressors, Pumps etc.</p>
                  </div>
                  <div className="benefit-item">
                    <h4>Global Network</h4>
                    <p>A vast network industry networks across various regions globally, with dedicated teams on the ground and various business alignments with key manufacturers and stockiest.</p>
                  </div>
                  <div className="benefit-item">
                    <h4>High-Tech Hubs</h4>
                    <p>Growing Hubs for High-Tech: Our presence at Cities like Bangalore, Hyderabad, and Pune have emerged as major hubs for electronics, IT hardware, and even aerospace components.</p>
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

export default SCM
