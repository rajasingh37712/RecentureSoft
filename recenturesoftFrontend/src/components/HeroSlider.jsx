const slides = [
  {
    image: 'https://www.recenturesoft.com/uploads/banner/5bf2b5e84089d9812a5a3736d650b247.webp',
    title: 'Software Development',
    desc: 'Get Scalable yet unique software development solutions that are both user centric and UI friendly as per your choice.',
  },
  {
    image: 'https://www.recenturesoft.com/uploads/banner/208bfb7c2390f668380f571de86a0115.webp',
    title: 'Digital Marketing',
    desc: 'Let the professionals uplift your online presence with the latest marketing trends and search engine visibility.',
  },
  {
    image: 'https://www.recenturesoft.com/uploads/banner/ffeb6fa35c1d3f64884c19624738df35.webp',
    title: 'Mobile App Development',
    desc: 'Let your code speak for itself with AI-based mobile applications and a feature-rich platform for your website.',
  },
  {
    image: 'https://www.recenturesoft.com/uploads/banner/580aff41092da9a743331c6113da593e.webp',
    title: 'Ecommerce Website Development',
    desc: 'Give your online retail store a brand new look with product catalogues, cart management and other features to build that professional look.',
  },
]

const HeroSlider = () => (
  <section className="hero-section">
    <div
      id="heroCarousel"
      className="carousel slide carousel-fade"
      data-bs-ride="carousel"
      data-bs-interval="3000"
      data-bs-pause="false"
      data-bs-touch="true"
    >
      <div className="carousel-indicators">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to={i}
            className={i === 0 ? 'active' : ''}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="carousel-inner">
        {slides.map((slide, i) => (
          <div key={slide.title} className={`carousel-item ${i === 0 ? 'active' : ''}`}>
            <div className="hero-slide" style={{ backgroundImage: `url(${slide.image})` }}>
              <div className="container">
                <div className="row justify-content-center">
                  <div className="col-lg-10">
                    <div className="hero-content text-center">
                      <h1>{slide.title}</h1>
                      <p>{slide.desc}</p>
                      <a href="#contact" className="main-btn hero-quote">Get a Quote</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        className="carousel-control-prev d-none d-md-flex"
        type="button"
        data-bs-target="#heroCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" />
      </button>
      <button
        className="carousel-control-next d-none d-md-flex"
        type="button"
        data-bs-target="#heroCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" />
      </button>
    </div>
  </section>
)

export default HeroSlider
