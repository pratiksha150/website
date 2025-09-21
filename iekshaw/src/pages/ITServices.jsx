import { useState } from 'react'

function ITServices() {
  const [activeTab, setActiveTab] = useState('capabilities')

  const handleTabClick = (tab) => {
    setActiveTab(tab)
  }

  return (
    <div className="it-services-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Iekshaw IT SERVICES</h1>
            <p>Technical Excellence in Networking, Security, and Digital Solutions</p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="tab-navigation">
        <div className="container">
          <div className="tab-buttons">
            <button 
              className={`tab-btn ${activeTab === 'capabilities' ? 'active' : ''}`}
              onClick={() => handleTabClick('capabilities')}
            >
              Our Capabilities
            </button>
            <button 
              className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => handleTabClick('security')}
            >
              Security Solutions
            </button>
            <button 
              className={`tab-btn ${activeTab === 'training' ? 'active' : ''}`}
              onClick={() => handleTabClick('training')}
            >
              Training Programs
            </button>
            <button 
              className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => handleTabClick('products')}
            >
              Products & Technologies
            </button>
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="tab-content-section">
        <div className="container">
          {activeTab === 'capabilities' && (
            <div className="tab-content">
              <div className="capabilities-grid">
                <div className="capability-card">
                  <div className="capability-icon">🌐</div>
                  <h3>Routing & Switching Excellence</h3>
                  <p>Technical support for multi-vendor routers and switches with comprehensive network auditing and security assessment capabilities.</p>
                </div>
                <div className="capability-card">
                  <div className="capability-icon">🔍</div>
                  <h3>Network Audits</h3>
                  <p>Professional network audits to assess existing routing and switching infrastructure, identify vulnerabilities, and recommend improvements.</p>
                </div>
                <div className="capability-card">
                  <div className="capability-icon">🛡️</div>
                  <h3>Incident Response Planning</h3>
                  <p>Develop plans and provide services for how to respond to and recover from cybersecurity incidents.</p>
                </div>
                <div className="capability-card">
                  <div className="capability-icon">🤖</div>
                  <h3>AI-Powered Threat Detection</h3>
                  <p>Advanced AI-powered threat detection systems to identify and mitigate security risks in real-time.</p>
                </div>
                <div className="capability-card">
                  <div className="capability-icon">☁️</div>
                  <h3>Cloud Security Tools</h3>
                  <p>Comprehensive cloud security solutions to protect your data and applications in cloud environments.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="tab-content">
              <div className="security-content">
                <h3>Cybersecurity Solutions</h3>
                <div className="security-grid">
                  <div className="security-item">
                    <h4>Ironclad Security</h4>
                    <p>Protect your sensitive data, intellectual property from cyber threats with our comprehensive security solutions.</p>
                  </div>
                  <div className="security-item">
                    <h4>Increased Productivity</h4>
                    <p>Network that supports seamless collaboration and efficient operations. Reduce downtime with our reliable solutions.</p>
                  </div>
                  <div className="security-item">
                    <h4>Inspection-Network Auditing</h4>
                    <p>Regular network audits to ensure security compliance and optimal performance across your infrastructure.</p>
                  </div>
                  <div className="security-item">
                    <h4>Data Protection</h4>
                    <p>Advanced data protection strategies to safeguard your critical business information and maintain compliance.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'training' && (
            <div className="tab-content">
              <div className="training-content">
                <h3>Professional Training Programs</h3>
                <div className="training-grid">
                  <div className="training-category">
                    <h4>Certification Programs</h4>
                    <ul>
                      <li>CCNA - Cisco Certified Network Associate</li>
                      <li>CCNP - Cisco Certified Network Professional</li>
                      <li>Cybersecurity Fundamentals</li>
                      <li>Salesforce Administration</li>
                    </ul>
                  </div>
                  <div className="training-category">
                    <h4>Technical Skills</h4>
                    <ul>
                      <li>Network Security & Firewalls</li>
                      <li>Cloud Computing & AWS</li>
                      <li>Python Programming for Engineers</li>
                      <li>Project Management for IT</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="tab-content">
              <div className="products-content">
                <h3>Products & Technologies</h3>
                <div className="products-grid">
                  <div className="product-category">
                    <h4>Networking Technologies</h4>
                    <div className="product-list">
                      <div className="product-item">CISCO- CCNA/CCNP</div>
                      <div className="product-item">NOKIA FP Silicon</div>
                      <div className="product-item">Palo Alto Networks</div>
                    </div>
                  </div>
                  <div className="product-category">
                    <h4>Software & Development</h4>
                    <div className="product-list">
                      <div className="product-item">PTC- Creo</div>
                      <div className="product-item">Sales Force</div>
                      <div className="product-item">Java</div>
                      <div className="product-item">Python</div>
                    </div>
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

export default ITServices
