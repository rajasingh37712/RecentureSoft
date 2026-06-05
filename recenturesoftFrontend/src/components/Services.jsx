const services = [
  {
    img: 'https://www.recenturesoft.com/assets/images/icon/software_development.webp',
    title: 'Software Development',
    desc: 'Get Feature-rich and scalable software solutions that speak of your business in an interactive manner.',
    items: ['CRM Development', 'CMS Development', 'Salesforce'],
  },
  {
    img: 'https://www.recenturesoft.com/assets/images/icon/website-develpoment.webp',
    title: 'Web Development',
    desc: 'Get extensive website development solutions for your business from some of the most experienced coding enthusiasts.',
    items: ['Web Design', 'Custom Web Development', 'Ecommerce Website Development'],
  },
  {
    img: 'https://www.recenturesoft.com/assets/images/icon/Mobile-app.webp',
    title: 'Mobile App Development',
    desc: 'Get your business a modern and interactive mobile application with multiple designs and frameworks to choose from.',
    items: ['IOS Apps Development', 'Hybrid Mobile App Development', 'Android Apps Development'],
  },
  {
    img: 'https://www.recenturesoft.com/assets/images/icon/digital-markting.webp',
    title: 'Digital Marketing',
    desc: "Build your website's digital marketing portfolio with excellent search engine results and greater visibility over the world wide web.",
    items: ['SEO Service', 'Social Networking', 'Content Writing'],
  },
]

const Services = () => (
  <section className="services-section" id="services">
    <div className="container">
      <div className="text-center mb-5">
        <h2 className="section-title">Our Services</h2>
        <p className="text-muted mx-auto" style={{ maxWidth: 540, fontSize: 15 }}>
          At Recenturesoft, serving you with the best is always our motto.
        </p>
      </div>

      <div className="row g-4">
        {services.map(svc => (
          <div className="col-md-6 col-lg-3" key={svc.title}>
            <div className="service-card">
              <img className="svc-icon-img" src={svc.img} alt={svc.title} />
              <h4>{svc.title}</h4>
              <p>{svc.desc}</p>
              <ul>
                {svc.items.map(item => (
                  <li key={item}><a href="#">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Services
