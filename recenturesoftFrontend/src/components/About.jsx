import { useState } from 'react'

const VIDEO_URL = 'https://www.youtube.com/embed/FUz4odWguvo?autoplay=1&rel=0'

const About = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false)

  return (
    <>
      <section className="about-section" id="about">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-xl-5 col-lg-6">
              <h2 className="section-title">
                Software Development and Integrated Solutions for Your Business
              </h2>
              <p className="about-copy">
                Recenturesoft Infotech is a premier web development company with some of the
                industry's highly skilled developers and UI/UX engineers offering top-notch
                web design and development services to our clients. Software and website
                developers at Recenturesoft enable us to partner with some of the industry's
                leaders who are capable of implementing new software into your organisation
                and maintain a seamless workflow as well.
              </p>

              <div className="experience-box">
                <div className="year"><h3>07</h3></div>
                <div className="text">
                  <h4>Plus specialised industries</h4>
                  <p>We have a unique yet simple approach for designing and structuring your site.</p>
                </div>
              </div>

              <div className="about-actions">
                <a href="#contact" className="main-btn">
                  Get Our Services
                </a>
                <a href="tel:+917770003288" className="support-link">
                  <span className="support-icon"><i className="bi bi-headset" /></span>
                  <span>
                    <small>any support?</small>
                    <strong>+91 777 000 3288</strong>
                  </span>
                </a>
              </div>
            </div>

            <div className="col-xl-7 col-lg-6">
              <div className="about-img-wrap">
                <img
                  src="https://www.recenturesoft.com/assets/images/about/img-3.webp"
                  alt="About Recenturesoft"
                />
              </div>
            </div>
          </div>

          <div className="video-glimpse">
            <div className="row align-items-center g-4">
              <div className="col-lg-5">
                <button
                  type="button"
                  className="video-play"
                  aria-label="Play Recenturesoft video"
                  onClick={() => setIsVideoOpen(true)}
                >
                  <i className="bi bi-play-fill" />
                </button>
                <h2>We are Recenturesoft</h2>
                <p>Here is a glimpse of what our thought process is. We at Recenturesoft strive for excellence.</p>
              </div>
              <div className="col-lg-7">
                <img
                  src="https://www.recenturesoft.com/assets/images/features/counter-img-1.webp"
                  alt="Recenturesoft counter"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {isVideoOpen && (
        <div className="video-modal" role="dialog" aria-modal="true" aria-label="Recenturesoft video">
          <button
            type="button"
            className="video-modal-backdrop"
            aria-label="Close video"
            onClick={() => setIsVideoOpen(false)}
          />
          <div className="video-modal-dialog">
            <button
              type="button"
              className="video-modal-close"
              aria-label="Close video"
              onClick={() => setIsVideoOpen(false)}
            >
              <i className="bi bi-x-lg" />
            </button>
            <div className="video-frame-wrap">
              <iframe
                src={VIDEO_URL}
                title="We are Recenturesoft"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default About
