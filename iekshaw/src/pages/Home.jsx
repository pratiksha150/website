import { Link } from 'react-router-dom'
import { useState } from 'react'

function Home() {
  const [activeTab, setActiveTab] = useState('overview')

  const handleTabClick = (tab) => {
    setActiveTab(tab)
  }

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <div className="hero-content">
            <h1>IEKSHAW TURBO SERVICES</h1>
            <h2>Driven by Expertise, Powered by Trust.</h2>
            <p>We believe technology is the foundation for business resilience and growth.<br />
            As an engineering & manufacturing company, we help organizations harness technology's potential with precision and innovation.</p>
            <div className="hero-actions">
              <Link to="/contact" className="cta-btn">Connect with Us</Link>
              <Link to="/about" className="cta-btn secondary">Learn More</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Company Overview Section */}
      <section className="company-overview">
        <div className="container">
          <div className="content-grid">
            <div className="content-card">
              <h3>Our Mission</h3>
              <p>At Iekshaw, we believe that technology is more than a tool, it is the foundation on which businesses build resilience, competitiveness, and growth. As an engineering services & Manufacturing company, our mission is to help organizations harness the full potential of technology with precision, reliability, and innovation at every stage of their digital journey.</p>
            </div>
            <div className="content-card">
              <h3>Our Vision</h3>
              <p>To be the world's most trusted and innovative supply chain partner, delivering exceptional value by optimizing the cost, flow of goods, information from source to customer. We look forward to building lasting relationships and driving tangible value together.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Business Verticals Section */}
      <section className="business-verticals">
        <div className="container">
          <h2>Our Business Verticals</h2>
          <div className="verticals-grid">
            <div className="vertical-card">
              <div className="vertical-icon">⚙️</div>
              <h3>Iekshaw TURBO SERVICES</h3>
              <p>On time with accuracy! - Erection & Commissioning, Maintenance & Overhauls, Spare Parts, Health Check Up, Modernizations & Upgrades</p>
              <Link to="/turbo-services" className="vertical-link">Explore Services</Link>
            </div>
            <div className="vertical-card">
              <div className="vertical-icon">💻</div>
              <h3>Iekshaw IT SERVICES</h3>
              <p>Technical Excellence in Routing & Switching, Network Audits, AI-Powered Threat Detection, Cloud Security Tools</p>
              <Link to="/it-services" className="vertical-link">Explore Services</Link>
            </div>
            <div className="vertical-card">
              <div className="vertical-icon">🎓</div>
              <h3>Iekshaw TRAINING ACADEMY</h3>
              <p>Empowering Freshers, Engineers & Working Professionals with Future-Ready Skills</p>
              <Link to="/training-academy" className="vertical-link">Explore Courses</Link>
            </div>
            <div className="vertical-card">
              <div className="vertical-icon">🚢</div>
              <h3>Iekshaw CATEGORY MANAGEMENT</h3>
              <p>World's most trusted and innovative supply chain partner, delivering exceptional value</p>
              <Link to="/scm" className="vertical-link">Explore SCM</Link>
            </div>
            <div className="vertical-card">
              <div className="vertical-icon">🏭</div>
              <h3>Iekshaw MANUFACTURING</h3>
              <p>Cutting-edge technology with proven expertise for reliable, high-quality engineering solutions</p>
              <Link to="/manufacturing" className="vertical-link">Explore Manufacturing</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="services-overview">
        <div className="container">
          <h2>Our Services</h2>
          <div className="tab-navigation">
            <div className="tab-buttons">
              <button 
                className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => handleTabClick('overview')}
              >
                Services Overview
              </button>
              <button 
                className={`tab-btn ${activeTab === 'capabilities' ? 'active' : ''}`}
                onClick={() => handleTabClick('capabilities')}
              >
                Key Capabilities
              </button>
              <button 
                className={`tab-btn ${activeTab === 'industries' ? 'active' : ''}`}
                onClick={() => handleTabClick('industries')}
              >
                Industries We Serve
              </button>
            </div>
          </div>
          
          <div className="tab-content-section">
            <div className="container">
              {activeTab === 'overview' && (
                <div className="tab-content">
                  <div className="services-grid">
                    <div className="service-card">
                      <div className="service-icon">⚙️</div>
                      <h3>Turbo Services</h3>
                      <p>Comprehensive turbo machinery services including erection, commissioning, maintenance, and modernization.</p>
                      <ul>
                        <li>Erection & Commissioning</li>
                        <li>Maintenance & Overhauls</li>
                        <li>Spare Parts Supply</li>
                        <li>Health Check Up</li>
                        <li>Energy Auditing</li>
                      </ul>
                    </div>
                    <div className="service-card">
                      <div className="service-icon">💻</div>
                      <h3>IT Services</h3>
                      <p>Advanced IT solutions including network security, cybersecurity, and cloud management.</p>
                      <ul>
                        <li>Network Security</li>
                        <li>Cybersecurity Solutions</li>
                        <li>Cloud Management</li>
                        <li>IT Training Programs</li>
                        <li>Technical Support</li>
                      </ul>
                    </div>
                    <div className="service-card">
                      <div className="service-icon">🎓</div>
                      <h3>Training Academy</h3>
                      <p>Professional training programs for engineers and IT professionals.</p>
                      <ul>
                        <li>Turbomachinery Training</li>
                        <li>IT Certification Programs</li>
                        <li>Quality Control Training</li>
                        <li>Software Development</li>
                        <li>Digital Marketing</li>
                      </ul>
                    </div>
                    <div className="service-card">
                      <div className="service-icon">🚢</div>
                      <h3>Supply Chain Management</h3>
                      <p>Comprehensive SCM solutions across multiple industries and product categories.</p>
                      <ul>
                        <li>Engineering Equipment</li>
                        <li>Construction Materials</li>
                        <li>Retail & Fashion</li>
                        <li>Global Sourcing</li>
                        <li>Cost Optimization</li>
                      </ul>
                    </div>
                    <div className="service-card">
                      <div className="service-icon">🏭</div>
                      <h3>Manufacturing</h3>
                      <p>Precision manufacturing with advanced technology and quality standards.</p>
                      <ul>
                        <li>Custom Fabrication</li>
                        <li>Advanced Welding</li>
                        <li>Laser Cutting</li>
                        <li>CNC Machining</li>
                        <li>Quality Assurance</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'capabilities' && (
                <div className="tab-content">
                  <div className="capabilities-grid">
                    <div className="capability-card">
                      <div className="capability-icon">🎯</div>
                      <h4>Technical Excellence</h4>
                      <p>We combine cutting-edge technology with proven expertise to deliver reliable, high-quality engineering solutions for every project.</p>
                    </div>
                    <div className="capability-card">
                      <div className="capability-icon">🔧</div>
                      <h4>Comprehensive Services</h4>
                      <p>From turbo services to IT solutions, training, SCM, and manufacturing - we provide end-to-end solutions.</p>
                    </div>
                    <div className="capability-card">
                      <div className="capability-icon">🌍</div>
                      <h4>Global Reach</h4>
                      <p>A vast network across various regions globally, with dedicated teams and business alignments with key manufacturers.</p>
                    </div>
                    <div className="capability-card">
                      <div className="capability-icon">⚡</div>
                      <h4>Innovation Focus</h4>
                      <p>We embrace cutting-edge technology and innovative approaches to solve complex challenges in engineering and IT.</p>
                    </div>
                    <div className="capability-card">
                      <div className="capability-icon">🤝</div>
                      <h4>Partnership Approach</h4>
                      <p>We work closely with our clients as trusted partners, understanding their unique needs and goals.</p>
                    </div>
                    <div className="capability-card">
                      <div className="capability-icon">📈</div>
                      <h4>Cost Optimization</h4>
                      <p>We identify opportunities to streamline processes, minimize waste, and secure favorable rates for our clients.</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'industries' && (
                <div className="tab-content">
                  <div className="industries-grid">
                    <div className="industry-category">
                      <h4>Energy & Power</h4>
                      <ul>
                        <li>Power Plants</li>
                        <li>Steam Turbines</li>
                        <li>Compressors</li>
                        <li>Energy Storage</li>
                        <li>Renewable Energy</li>
                      </ul>
                    </div>
                    <div className="industry-category">
                      <h4>Manufacturing</h4>
                      <ul>
                        <li>Heavy Machinery</li>
                        <li>Precision Engineering</li>
                        <li>Custom Fabrication</li>
                        <li>Quality Control</li>
                        <li>Process Optimization</li>
                      </ul>
                    </div>
                    <div className="industry-category">
                      <h4>Information Technology</h4>
                      <ul>
                        <li>Network Infrastructure</li>
                        <li>Cybersecurity</li>
                        <li>Cloud Solutions</li>
                        <li>Software Development</li>
                        <li>Digital Transformation</li>
                      </ul>
                    </div>
                    <div className="industry-category">
                      <h4>Construction & Infrastructure</h4>
                      <ul>
                        <li>Construction Materials</li>
                        <li>Infrastructure Projects</li>
                        <li>Engineering Services</li>
                        <li>Project Management</li>
                        <li>Quality Assurance</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <h2>Why Choose IEKSHAW TURBO SERVICES?</h2>
          <div className="values-grid">
            <div className="value-item">
              <h4>Excellence</h4>
              <p>We strive for the highest standards in everything we do, delivering quality solutions that exceed expectations.</p>
            </div>
            <div className="value-item">
              <h4>Innovation</h4>
              <p>We embrace cutting-edge technology and innovative approaches to solve complex challenges.</p>
            </div>
            <div className="value-item">
              <h4>Reliability</h4>
              <p>We build trust through consistent, dependable service and transparent communication.</p>
            </div>
            <div className="value-item">
              <h4>Partnership</h4>
              <p>We work closely with our clients as trusted partners, understanding their unique needs and goals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Business?</h2>
            <p>Let's discuss how our engineering and IT solutions can help your organization achieve its goals.</p>
            <div className="cta-actions">
              <Link to="/contact" className="cta-btn">Get Started Today</Link>
              <Link to="/about" className="cta-btn secondary">Learn More About Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home