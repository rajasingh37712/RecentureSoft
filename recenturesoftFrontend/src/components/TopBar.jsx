const TopBar = () => (
  <div className="top-bar d-none d-lg-block">
    <div className="container">
      <div className="d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-3">
          <a href="mailto:info@recenturesoft.com">
            <i className="bi bi-envelope me-1" />info@recenturesoft.com
          </a>
          <span className="text-secondary">|</span>
          <a href="https://wa.me/917770003288">
            <i className="bi bi-whatsapp me-1" />WhatsApp: +91 777 000 3288
          </a>
        </div>
        <div className="social-links">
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
    </div>
  </div>
)

export default TopBar
