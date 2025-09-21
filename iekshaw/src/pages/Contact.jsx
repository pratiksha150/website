import { useEffect, useRef, useState } from 'react'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const nextRef = useRef(null)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <section className="contact">
      <div className="section container">
        <div className="contact__header">
          <div className="contact__icon">💬</div>
          <h1>Let's Talk</h1>
          <p className="muted">Every outcome starts with a conversation</p>
        </div>
        {sent && (
          <div className="alert success thanks">😊 Thanks{form.name ? `, ${form.name}` : ''}! Your message has been sent. We'll get back to you shortly.</div>
        )}
        
        <div className="contact-content">
          <div className="contact-info">
            <h3>Get in Touch</h3>
            <div className="company-details">
              <h4>IEKSHAW TURBO SERVICES PRIVATE LIMITED</h4>
              <div className="contact-item">
                <h5>📍 Address</h5>
                <p>LINEA, SR NO. 65<br />
                HANDEWADI ROAD, HADAPSAR<br />
                PUNE 411028 (INDIA)</p>
              </div>
              <div className="contact-item">
                <h5>📧 Email</h5>
                <p>itsturboservices@gmail.com</p>
              </div>
              <div className="contact-item">
                <h5>🌐 Website</h5>
                <p>www.iekshaw-solutions.com</p>
              </div>
              <div className="contact-item">
                <h5>🏷️ Tagline</h5>
                <p>On time with accuracy!</p>
              </div>
            </div>
          </div>
          
          <form
            className="form"
            onSubmit={async (e) => {
              e.preventDefault()
              const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
              })
              const ok = res.ok
              setSent(ok)
              if (ok) setForm({ name: '', email: '', message: '' })
            }}
          >
            <div className="form__row">
              <label>Your Name</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" required />
            </div>
            <div className="form__row">
              <label>Email Address</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter your email" required />
            </div>
            <div className="form__row">
              <label>Phone Number</label>
              <input type="tel" name="phone" value={form.phone || ''} onChange={handleChange} placeholder="Enter your phone number" />
            </div>
            <div className="form__row">
              <label>Company</label>
              <input name="company" value={form.company || ''} onChange={handleChange} placeholder="Enter your company" />
            </div>
            <div className="form__row">
              <label>Website</label>
              <input name="website" value={form.website || ''} onChange={handleChange} placeholder="Enter your website" />
            </div>
            <div className="form__row">
              <label>Select Option</label>
              <select name="service" value={form.service || ''} onChange={handleChange} required>
                <option value="">Select an Option*</option>
                <option value="Software Development">Software Development</option>
                <option value="QA Services">QA Services</option>
                <option value="Corporate Training">Corporate Training</option>
                <option value="Resource Requirement">Resource Requirement</option>
                <option value="Social Media Marketing">Social Media Marketing</option>
                <option value="SEO Service">SEO Service</option>
                <option value="Email Marketing">Email Marketing</option>
                <option value="Google ADS Pay Per Click">Google ADS Pay Per Click</option>
                <option value="Whatsapp Campaign">Whatsapp Campaign</option>
              </select>
            </div>
            <div className="form__row">
              <label>Requirement</label>
              <textarea name="message" rows="5" value={form.message} onChange={handleChange} placeholder="Enter your Requirement" required />
            </div>
            <button className="btn btn--primary" type="submit">Submit</button>
          </form>
        </div>
        <script suppressHydrationWarning>{`/* noop for SSR tools */`}</script>
        {(() => {
          // Detect ?sent=1 and show banner without reloading again
          const params = new URLSearchParams(window.location.search)
          if (params.get('sent') === '1' && !sent) {
            setTimeout(() => setSent(true), 0)
            // Clean URL
            const url = new URL(window.location.href)
            url.searchParams.delete('sent')
            window.history.replaceState({}, '', url)
          }
        })()}
      </div>
    </section>
  )
}

export default Contact