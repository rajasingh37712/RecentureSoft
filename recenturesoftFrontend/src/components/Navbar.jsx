const solutionsMenu = [
  {
    label: 'Software Development',
    items: ['CRM', 'CMS', 'Salesforce'],
  },
  {
    label: 'Web Development',
    items: ['Web Design', 'Custom Web Dev'],
  },
  {
    label: 'E-Commerce',
    items: ['Opencart', 'Magento', 'WordPress', 'Shopify'],
  },
  {
    label: 'Mobile App Development',
    items: ['iPhone Apps', 'iPad Apps', 'Android Apps'],
  },
  {
    label: 'Technology Solution',
    items: ['HTML5', 'Node.js', 'Java', 'Python', 'Flask'],
  },
  {
    label: 'Digital Marketing',
    items: ['SEO Service', 'SEO Package', 'Social Networking', 'Content Writing'],
  },
]

const Navbar = () => (
  <nav className="navbar navbar-expand-lg main-navbar">
    <div className="container">
      <a className="navbar-brand brand-lockup" href="#" aria-label="Recenturesoft home">
        <img
          src="https://www.recenturesoft.com/assets/img/740a1e59b1ac41a265401dd0a62974c9.png"
          alt="Recenturesoft"
        />
        <span className="brand-text">
          <strong>Recenturesoft</strong>
          <small>Infotech Pvt Ltd</small>
        </span>
      </a>
      <button
        className="navbar-toggler border-0 shadow-none"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNav"
      >
        <span className="navbar-toggler-icon" />
      </button>

      <div className="collapse navbar-collapse" id="mainNav">
        <ul className="navbar-nav ms-auto align-items-lg-center">
          <li className="nav-item">
            <a className="nav-link active" href="#">Home</a>
          </li>

          {/* Mega / dropdown Solutions */}
          <li className="nav-item dropdown">
            <a
              className="nav-link dropdown-toggle"
              href="#"
              data-bs-toggle="dropdown"
            >
              Solutions
            </a>
            <ul className="dropdown-menu p-3" style={{ minWidth: 700 }}>
              <div className="row g-3">
                {solutionsMenu.map(cat => (
                  <div className="col-6 col-md-4" key={cat.label}>
                    <div className="fw-bold text-primary mb-1" style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 }}>
                      {cat.label}
                    </div>
                    {cat.items.map(it => (
                      <a key={it} className="dropdown-item px-0 py-1" href="#" style={{ fontSize: 13 }}>
                        {it}
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </ul>
          </li>

          {['About Us', 'Portfolio', 'Blog', 'Event', 'News'].map(label => (
            <li className="nav-item" key={label}>
              <a className="nav-link" href="#">{label}</a>
            </li>
          ))}

          <li className="nav-item">
            <a className="nav-link" href="#">Contact Us</a>
          </li>
        </ul>

        <a href="#" className="btn-quote d-none d-lg-inline-block ms-2">
          Get a Quote
        </a>
      </div>
    </div>
  </nav>
)

export default Navbar
