const pfItems = [
  {
    icon: 'bi-database',
    title: 'Data Management Softwares',
    desc: 'Our software developers are skilled to provide high-end technological solutions, applications, ERP and customised platforms for your business.',
  },
  {
    icon: 'bi-shop',
    title: 'Online Retail Store',
    desc: 'The creative and research analysis team at Recenturesoft strives to create a modern platform to put your store and eCommerce vision on the world wide web.',
  },
  {
    icon: 'bi-search',
    title: 'Search Engine Optimisation',
    desc: 'Our team also has customised solutions to help boost your website traffic and improve search engine visibility through organic and inorganic market segments.',
  },
]

const PortfolioFeature = () => (
  <section className="portfolio-feature">
    <div className="container">
      <div className="row align-items-center g-5">
        <div className="col-lg-5">
          <img
            className="gallery-img"
            src="https://www.recenturesoft.com/assets/images/block/gallery-1.webp"
            alt="Recenturesoft solutions"
          />
        </div>
        <div className="col-lg-7">
          <h2 className="section-title">A Glimpse of what We have for You</h2>
          <div className="feature-list">
            {pfItems.map(item => (
              <div className="pf-item" key={item.title}>
                <div className="pf-icon">
                  <i className={`bi ${item.icon}`} />
                </div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default PortfolioFeature
