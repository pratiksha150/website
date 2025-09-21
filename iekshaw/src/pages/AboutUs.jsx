import { useState } from 'react'

function AboutUs() {
  const [activeTab, setActiveTab] = useState('overview')

  const handleTabClick = (tab) => {
    setActiveTab(tab)
  }

  return (
    <div className="about-us-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <div className="hero-content">
            <h1>About IEKSHAW TURBO SERVICES</h1>
            <p>Engineering Excellence, Manufacturing Innovation, and Digital Transformation</p>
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
              Company Overview
            </button>
            <button 
              className={`tab-btn ${activeTab === 'mission' ? 'active' : ''}`}
              onClick={() => handleTabClick('mission')}
            >
              Mission & Vision
            </button>
            <button 
              className={`tab-btn ${activeTab === 'structure' ? 'active' : ''}`}
              onClick={() => handleTabClick('structure')}
            >
              Organizational Structure
            </button>
            <button 
              className={`tab-btn ${activeTab === 'values' ? 'active' : ''}`}
              onClick={() => handleTabClick('values')}
            >
              Core Values
            </button>
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="tab-content-section">
        <div className="container">
          {activeTab === 'overview' && (
            <div className="tab-content">
              <div className="content-grid">
                <div className="content-card">
                  <h3>Company Overview</h3>
                  <p>IEKSHAW TURBO SERVICES PRIVATE LIMITED is a leading engineering and IT solutions provider dedicated to delivering innovative and reliable services that empower businesses in their digital transformation journey across energy and enterprise sectors.</p>
                  <p>We combine cutting-edge technology with proven expertise to deliver reliable, high-quality engineering solutions for every project. Our operations are guided by stringent quality standards and advanced technology.</p>
                </div>
                <div className="content-card">
                  <h3>Our Expertise</h3>
                  <ul>
                    <li>Turbo Services - Erection & Commissioning</li>
                    <li>IT Services - Technical Excellence</li>
                    <li>Training Academy - Future-Ready Skills</li>
                    <li>Category Management - SCM Solutions</li>
                    <li>Manufacturing - Precision Engineering</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'mission' && (
            <div className="tab-content">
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
          )}

          {activeTab === 'structure' && (
            <div className="tab-content">
              <div className="content-grid">
                <div className="content-card">
                  <h3>Business Verticals</h3>
                  <div className="verticals-list">
                    <div className="vertical-item">
                      <h4>Iekshaw TURBO SERVICES</h4>
                      <p>On time with accuracy! - Erection & Commissioning, Maintenance & Overhauls, Spare Parts, Health Check Up, Modernizations & Upgrades</p>
                    </div>
                    <div className="vertical-item">
                      <h4>Iekshaw IT SERVICES</h4>
                      <p>Technical excellence in Routing & Switching, Network Audits, AI-Powered Threat Detection, Cloud Security Tools</p>
                    </div>
                    <div className="vertical-item">
                      <h4>Iekshaw TRAINING ACADEMY</h4>
                      <p>Future-ready skills for Turbomachinery & Power Plants, Information Technology, Quality Control & Auditing</p>
                    </div>
                    <div className="vertical-item">
                      <h4>Iekshaw CATEGORY MANAGEMENT</h4>
                      <p>SCM Solutions across Engineering Equipments, Construction Material, Retail and Fashion</p>
                    </div>
                    <div className="vertical-item">
                      <h4>Iekshaw MANUFACTURING</h4>
                      <p>Precision engineering with custom fabrication, advanced welding, laser cutting and CNC machining services</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'values' && (
            <div className="tab-content">
              <div className="content-grid">
                <div className="content-card">
                  <h3>Core Values</h3>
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
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default AboutUs
