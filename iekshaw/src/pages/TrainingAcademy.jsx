import { useState } from 'react'

function TrainingAcademy() {
  const [activeTab, setActiveTab] = useState('overview')

  const handleTabClick = (tab) => {
    setActiveTab(tab)
  }

  return (
    <div className="training-academy-page">
      {/* Hero Section */}
      <section className="page-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Iekshaw TRAINING ACADEMY</h1>
            <p>Empowering Freshers, Engineers & Working Professionals with Future-Ready Skills</p>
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
              Academy Overview
            </button>
            <button 
              className={`tab-btn ${activeTab === 'turbomachinery' ? 'active' : ''}`}
              onClick={() => handleTabClick('turbomachinery')}
            >
              Turbomachinery & Power Plants
            </button>
            <button 
              className={`tab-btn ${activeTab === 'technology' ? 'active' : ''}`}
              onClick={() => handleTabClick('technology')}
            >
              Information Technology
            </button>
            <button 
              className={`tab-btn ${activeTab === 'quality' ? 'active' : ''}`}
              onClick={() => handleTabClick('quality')}
            >
              Quality Control & Auditing
            </button>
            <button 
              className={`tab-btn ${activeTab === 'programs' ? 'active' : ''}`}
              onClick={() => handleTabClick('programs')}
            >
              Course Programs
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
                  <h3>About Our Training Academy</h3>
                  <p>Our Training Academy is dedicated to bridging the gap between industry needs and professional expertise. We provide specialized training for engineers, technicians, and IT professionals with the knowledge and practical skills required to excel in today's fast-evolving technological landscape.</p>
                </div>
                <div className="content-card">
                  <h3>Why Choose Iekshaw Training Academy?</h3>
                  <ul>
                    <li>Industry-experienced instructors</li>
                    <li>Hands-on practical training</li>
                    <li>Certification programs</li>
                    <li>Career placement assistance</li>
                    <li>Flexible learning schedules</li>
                    <li>Modern training facilities</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'turbomachinery' && (
            <div className="tab-content">
              <div className="course-content">
                <h3>Turbomachinery & Power Plants</h3>
                <div className="course-grid">
                  <div className="course-item">
                    <h4>Power-to-X Technologies</h4>
                    <p>Learn about emerging power-to-X technologies and their applications in modern energy systems.</p>
                  </div>
                  <div className="course-item">
                    <h4>Steam Turbine Engineering</h4>
                    <p>Comprehensive training on steam turbine design, operation, and maintenance.</p>
                  </div>
                  <div className="course-item">
                    <h4>Compressor Industry</h4>
                    <p>In-depth knowledge of compressor systems, selection, and optimization.</p>
                  </div>
                  <div className="course-item">
                    <h4>Carbon Capture and Future Industry Trends</h4>
                    <p>Understanding carbon capture technologies and future industry developments.</p>
                  </div>
                  <div className="course-item">
                    <h4>Installation & Commissioning of Steam Turbines</h4>
                    <p>Practical training on steam turbine installation and commissioning procedures.</p>
                  </div>
                  <div className="course-item">
                    <h4>Power Plant Operations</h4>
                    <p>Comprehensive training on power plant operations and management.</p>
                  </div>
                  <div className="course-item">
                    <h4>Energy Storage and Future of Energy Sector</h4>
                    <p>Explore energy storage technologies and the future of the energy sector.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'technology' && (
            <div className="tab-content">
              <div className="course-content">
                <h3>Information Technology</h3>
                <div className="course-grid">
                  <div className="course-item">
                    <h4>Routing & Switching</h4>
                    <p>Comprehensive training on network routing and switching technologies.</p>
                  </div>
                  <div className="course-item">
                    <h4>IT & Cybersecurity</h4>
                    <p>Advanced cybersecurity training for IT professionals.</p>
                  </div>
                  <div className="course-item">
                    <h4>Cloud Management</h4>
                    <p>Learn cloud computing fundamentals and management strategies.</p>
                  </div>
                  <div className="course-item">
                    <h4>Python Programming</h4>
                    <p>Complete Python programming course for engineers and developers.</p>
                  </div>
                  <div className="course-item">
                    <h4>Java Development</h4>
                    <p>Full-stack Java development training program.</p>
                  </div>
                  <div className="course-item">
                    <h4>PTC Creo</h4>
                    <p>Professional CAD training using PTC Creo software.</p>
                  </div>
                  <div className="course-item">
                    <h4>ASPEN Hysys</h4>
                    <p>Process simulation training using ASPEN Hysys software.</p>
                  </div>
                  <div className="course-item">
                    <h4>Future IT Infrastructure</h4>
                    <p>Understanding emerging IT infrastructure technologies and trends.</p>
                  </div>
                  <div className="course-item">
                    <h4>IT - Academics to Corporate</h4>
                    <p>Bridging the gap between academic knowledge and corporate requirements.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'quality' && (
            <div className="tab-content">
              <div className="course-content">
                <h3>Quality Control & Auditing</h3>
                <div className="course-grid">
                  <div className="course-item">
                    <h4>ISO 9001 Training Courses - Quality Management</h4>
                    <p>Comprehensive ISO 9001 quality management system training.</p>
                  </div>
                  <div className="course-item">
                    <h4>QMS ISO 9001:2015 Lead Auditor - Virtual Training Course</h4>
                    <p>Advanced lead auditor training for ISO 9001:2015 quality management systems.</p>
                  </div>
                  <div className="course-item">
                    <h4>Turbomachinery Lead Auditor Virtual Training Course</h4>
                    <p>Specialized lead auditor training for turbomachinery industry standards.</p>
                  </div>
                  <div className="course-item">
                    <h4>Turbomachinery-NDT Advance Virtual Course</h4>
                    <p>Advanced Non-Destructive Testing training for turbomachinery applications.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'programs' && (
            <div className="tab-content">
              <div className="programs-content">
                <h3>Available Course Programs</h3>
                <div className="programs-grid">
                  <div className="program-category">
                    <h4>Software Development</h4>
                    <ul>
                      <li>Complete Software Testing</li>
                      <li>Selenium + Java Automation</li>
                      <li>API Testing</li>
                      <li>Data Science</li>
                      <li>Java Development</li>
                      <li>Full Stack Development MERN Stack</li>
                      <li>Full Stack Development with Python</li>
                    </ul>
                  </div>
                  <div className="program-category">
                    <h4>Digital Marketing</h4>
                    <ul>
                      <li>Digital Marketing Fundamentals</li>
                      <li>SEO & SEM Strategies</li>
                      <li>Social Media Marketing</li>
                      <li>Content Marketing</li>
                    </ul>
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

export default TrainingAcademy
