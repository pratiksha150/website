function About() {
  return (
    <section className="about">
      <div className="about__background">
        <div className="about__slide about__slide--1"></div>
        <div className="about__slide about__slide--2"></div>
        <div className="about__slide about__slide--3"></div>
      </div>
      <div className="section container about__content">
        <h1>About Iekshaw Turbo Services</h1>
        <div className="grid three">
          <div className="card product">
            <h3>Our Mission</h3>
            <p>
              At Iekshaw, we believe that technology is more than a tool, it is the foundation on which businesses build resilience, competitiveness, and growth. As an engineering services & Manufacturing company, our mission is to help organizations harness the full potential of technology with precision, reliability, and innovation at every stage of their digital journey.
            </p>
          </div>
          <div className="card product">
            <h3>Our Vision</h3>
            <p>
              To be the world's most trusted and innovative supply chain partner, delivering exceptional value by optimizing the cost, flow of goods, information from source to customer. We look forward to building lasting relationships and driving tangible value together.
            </p>
          </div>
          <div className="card product">
            <h3>Our Business Verticals</h3>
            <ul className="list">
              <li>Iekshaw TURBO SERVICES - On time with accuracy!</li>
              <li>Iekshaw IT SERVICES - Technical excellence</li>
              <li>Iekshaw TRAINING ACADEMY - Future-ready skills</li>
              <li>Iekshaw CATEGORY MANAGEMENT - SCM Solutions</li>
              <li>Iekshaw MANUFACTURING - Precision engineering</li>
            </ul>
          </div>
        </div>
        
        <div className="about-details">
          <div className="card product">
            <h3>What We Achieve</h3>
            <p>
              From infrastructure modernization and cloud transformation to enterprise applications and managed IT services. We provide solutions that are not only technically sound but also aligned with the strategic objectives of our clients.
            </p>
            <p>
              We identify opportunities to streamline processes, minimize waste, and secure favorable rates, directly impacting your bottom line. We help our customers to identify cost effective, reliable source of critical machinery like Turbines, Aerospace components, Compressors, Pumps etc.
            </p>
            <p>
              A vast network industry networks across various regions globally, with dedicated teams on the ground and various business alignments with key manufacturers and stockiest. Growing Hubs for High-Tech: Our presence at Cities like Bangalore, Hyderabad, and Pune have emerged as major hubs for electronics, IT hardware, and even aerospace components.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About