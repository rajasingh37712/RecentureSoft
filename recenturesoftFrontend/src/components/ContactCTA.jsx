import { useState } from 'react'

const ContactCTA = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  return (
    <section className="cta-section" id="contact">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* Info */}
          <div className="col-lg-5">
            <span className="section-label" style={{ color: '#81aaff' }}>Get In Touch</span>
            <h2 className="section-title" style={{ color: '#fff' }}>
              Let's Talk About <span style={{ color: '#81aaff' }}>IT Solutions</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,.7)', fontSize: 15, lineHeight: 1.8, marginBottom: 36 }}>
              Reach out to our team of experts and let us help you transform your business
              with cutting-edge technology solutions.
            </p>

            {[
              { icon: 'bi-envelope', label: 'Email', val: 'info@recenturesoft.com' },
              { icon: 'bi-whatsapp', label: 'WhatsApp Only', val: '+91 777 000 3288' },
              { icon: 'bi-geo-alt', label: 'Address', val: 'A-125, 1st Floor, Sector-63, Noida, UP 201301' },
            ].map(ci => (
              <div className="contact-info-item" key={ci.label}>
                <div className="ci-icon"><i className={`bi ${ci.icon}`} /></div>
                <div>
                  <h6>{ci.label}</h6>
                  <p>{ci.val}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="col-lg-7">
            <div className="contact-form-card">
              <h4 className="text-white fw-700 mb-4" style={{ fontFamily: 'Raleway, sans-serif', fontWeight: 700 }}>
                Send Us a Message
              </h4>
              <div className="row g-3">
                <div className="col-md-6">
                  <input
                    className="form-control"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="col-md-6">
                  <input
                    className="form-control"
                    placeholder="Email Address"
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <input
                    className="form-control"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <textarea
                    className="form-control"
                    rows={4}
                    placeholder="Your Message"
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                  />
                </div>
                <div className="col-12">
                  <button className="btn btn-primary px-5 py-2 fw-bold w-100">
                    <i className="bi bi-send me-2" />Submit Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactCTA
