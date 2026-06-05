const skillItems = [
  {
    pct: '89%',
    title: 'IT Consultation',
    desc: 'Experienced professionals to offer software, website and marketing services.',
  },
  {
    pct: '67%',
    title: 'Management',
    desc: 'A dedicated team to walk you through our packages and offers.',
  },
]

const SkillsSection = () => (
  <section className="skills-section">
    <div className="skill-objects" aria-hidden="true">
      <img
        className="skill-object skill-object-left"
        src="https://www.recenturesoft.com/assets/images/objects/object-5.png"
        alt=""
      />
      <img
        className="skill-object skill-object-right"
        src="https://www.recenturesoft.com/assets/images/objects/object-6.png"
        alt=""
      />
    </div>

    <div className="container">
      <div className="row align-items-center g-5">
        <div className="col-lg-7">
          <div className="skill-img-box">
            <img
              className="skill-shape"
              src="https://www.recenturesoft.com/assets/images/objects/object-7.png"
              alt=""
              aria-hidden="true"
            />
            <div className="row g-4 align-items-start">
              <div className="col-md-5">
                <div className="skill-img skill-img-small">
                  <img
                    src="https://www.recenturesoft.com/assets/images/skill/img-1.webp"
                    alt="Recenturesoft consultant"
                  />
                </div>
              </div>
              <div className="col-md-7">
                <div className="skill-img skill-img-large">
                  <img
                    src="https://www.recenturesoft.com/assets/images/skill/img-2.webp"
                    alt="Recenturesoft business consultant"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="skill-content-box">
            <h2 className="section-title">
              One of the Leading Digital Solutions Provider in India
            </h2>
            <p className="skill-copy">
              We have certain expertise in creating scalable digital solutions like
              website development, software development, organic and paid marketing for your business.
            </p>

            <div className="row g-4">
              {skillItems.map(item => (
                <div className="col-md-6" key={item.title}>
                  <div className="skill-percent-card">
                    <div className="skill-percent-ring">
                      <span>{item.pct}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)

export default SkillsSection
