function Services() {
  const services = [
    { 
      title: 'Software Development', 
      description: 'We combine cutting-edge technology and domain expertise to deliver tailored, user-centric software solutions that drive digital transformation.',
      icon: '💻'
    },
    { 
      title: 'Business Executive', 
      description: 'Delivered impactful business strategies that drive success.',
      icon: '📊'
    },
    { 
      title: 'Digital Marketing', 
      description: 'Delivered high-performance digital marketing campaigns to maximize engagement.',
      icon: '📱'
    },
    { 
      title: 'Training', 
      description: 'Delivered transformative training programs to empower professionals.',
      icon: '🎓'
    },
    { 
      title: 'Outsourcing', 
      description: 'Delivered seamless outsourcing solutions to optimize business operations.',
      icon: '🤝'
    },
    { 
      title: 'QA Services', 
      description: 'Delivered top-tier QA services ensuring flawless software performance.',
      icon: '✅'
    }
  ]

  const industries = [
    { name: 'Banking', description: 'Delivered impactful banking strategies that drive financial success.' },
    { name: 'Education', description: 'Delivered transformative education strategies that enhance learning outcomes.' },
    { name: 'Healthcare', description: 'Delivered innovative healthcare strategies that improve patient care.' },
    { name: 'Insurance', description: 'Delivered strategic insurance solutions that optimize risk management.' },
    { name: 'Finance', description: 'Delivered cutting-edge financial strategies that drive sustainable growth.' },
    { name: 'Manufacturing', description: 'Delivered efficient manufacturing strategies that enhance productivity.' },
    { name: 'Telecom & Utilities', description: 'Delivered forward-thinking telecom and utility strategies that improve connectivity and efficiency.' },
    { name: 'Travel & Hospitality', description: 'Delivered dynamic travel and hospitality strategies that enhance customer experiences.' },
    { name: 'Retail & Consumer', description: 'Delivered impactful retail and consumer strategies that boost engagement and sales.' }
  ]

  const courses = [
    'Complete Software Testing',
    'Selenium + Java Automation',
    'API Testing',
    'Data Science',
    'Java Development',
    'Full Stack Development MERN Stack',
    'Full Stack Development with Python',
    'Digital Marketing'
  ]

  return (
    <section className="services-page">
      <div className="container">
        <div className="services-header">
          <h1>Services</h1>
          <p>Comprehensive solutions for your business needs</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button className="service-btn">View</button>
            </div>
          ))}
        </div>

        <div className="industries-section">
          <h2>Industries</h2>
          <div className="industries-grid">
            {industries.map((industry, index) => (
              <div className="industry-item" key={index}>
                <h4>{industry.name}</h4>
                <p>{industry.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="courses-section">
          <h2>Courses</h2>
          <div className="courses-grid">
            {courses.map((course, index) => (
              <div className="course-item" key={index}>
                <h4>{course}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services