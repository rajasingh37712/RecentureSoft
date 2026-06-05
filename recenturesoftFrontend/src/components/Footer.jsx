const Footer = () => (
  <footer className="main-footer">
    <div className="container">
      <div className="row g-4">
        {/* Brand */}
        <div className="col-lg-4 col-md-6">
          <a href="#" className="footer-brand" aria-label="Recenturesoft home">
            <img
              src="https://www.recenturesoft.com/assets/images/logo/logo-6-white.png"
              alt="Recenturesoft"
              className="footer-logo"
            />
            <span>
              <strong>Recenturesoft</strong>
              <small>Infotech Pvt Ltd</small>
            </span>
          </a>
          <p className="footer-desc">
            Recenturesoft Infotech Pvt Ltd is a Leading Software Development Company in
            India that Offers the Best Custom Software Development, eCommerce Website
            Development, Mobile App Development and SEO Services.
          </p>
          <div className="footer-social">
            {[
              { icon: 'bi-facebook', url: '#' },
              { icon: 'bi-twitter-x', url: '#' },
              { icon: 'bi-linkedin', url: '#' },
              { icon: 'bi-pinterest', url: '#' },
              { icon: 'bi-instagram', url: '#' },
              { icon: 'bi-youtube', url: '#' },
            ].map(s => (
              <a key={s.icon} href={s.url}><i className={`bi ${s.icon}`} /></a>
            ))}
          </div>
        </div>

        {/* Company */}
        <div className="col-lg-2 col-md-6 col-sm-6">
          <h6 className="footer-heading">Company</h6>
          <ul className="footer-links">
            {['About Us', 'Contact', 'Career', 'Sitemap', 'Privacy Policy', 'Terms & Conditions'].map(l => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
        </div>

        {/* Technology */}
        <div className="col-lg-3 col-md-6 col-sm-6">
          <h6 className="footer-heading">Technology</h6>
          <ul className="footer-links">
            {['OpenCart Development', 'Magento Development', 'WordPress Development', 'Node JS Development', 'Python Development', 'Technology List'].map(l => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="col-lg-3 col-md-6">
          <h6 className="footer-heading">Services</h6>
          <ul className="footer-links">
            {['Software Development', 'Web Development', 'Mobile App Development', 'E-Commerce', 'Digital Marketing', 'SEO Service'].map(l => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
          <div className="mt-4">
            <h6 className="footer-heading">Certification / Partner</h6>
            <div className="cert-badges">
              <img src="https://www.recenturesoft.com/assets/images/cmmi-level-3.webp" alt="CMMI" />
              <img src="https://www.recenturesoft.com/assets/images/iso.webp" alt="ISO" />
              <img src="https://www.recenturesoft.com/assets/images/google-partner.webp" alt="Google Partner" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <p className="mb-0">&copy; Recenturesoft. 2025. All Rights Reserved.</p>
          <div className="d-flex gap-3">
            <a href="#" className="text-secondary" style={{ fontSize: 13 }}>Privacy Policy</a>
            <a href="#" className="text-secondary" style={{ fontSize: 13 }}>Terms &amp; Conditions</a>
            <a href="#" className="text-secondary" style={{ fontSize: 13 }}>Sitemap</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
)

export default Footer
