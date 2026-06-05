const testimonials = [
  {
    img: 'https://www.recenturesoft.com/uploads/testimonials/61157fd56ef497fee151db263efeefda.jpg',
    name: 'Franklin Brice',
    role: 'Director',
    text: "Revamping my company's official website using Recenturesoft's SEO services did wonders for my website's online search engine ranking! It was a great experience working with a team of such flexible and responsive employees.",
  },
  {
    img: 'https://www.recenturesoft.com/uploads/testimonials/623dc99d1244aee4370164a2eca3dfb3.jpg',
    name: 'Philip Dixon',
    role: 'Creative Director',
    text: 'Recenturesoft has completely changed the appearance of my website in terms of the design and customisation options. They have given me something that I can be proud of.',
  },
  {
    img: 'https://www.recenturesoft.com/uploads/testimonials/56d5c06c03ff3bb9410c7872355a23ff.jpg',
    name: 'Timothy Rios',
    role: 'Marketing Manager',
    text: "My company's online search engine ranking improved marginally using Recenturesoft's SEO services. They did not take it as just another URL and worked on it with complete dedication.",
  },
  {
    img: 'https://www.recenturesoft.com/uploads/testimonials/bfe7ab97cf96cf553250950bfd5ec289.jpg',
    name: 'Michile Johnson',
    role: 'CEO',
    text: 'Even though my startup started small, today it is the second top-ranking option on the first page of Google. The SEO team at Recenturesoft Infotech has greatly helped me in achieving my goals.',
  },
  {
    img: 'https://www.recenturesoft.com/uploads/testimonials/87ceef8d3f118f3a464787e83a01ff6f.jpg',
    name: 'Desirae Karla',
    role: 'Manager',
    text: 'Trusting Recenturesoft was one of the best business decisions I ever made! Today, not only does my website have more traffic but it also offers a more satisfying customer experience.',
  },
]

const testimonialTrack = [...testimonials, ...testimonials]

const Testimonials = () => (
  <section className="testimonials-section">
    <div className="container">
      <div className="text-center mb-5">
        <h2 className="section-title">What Our Clients Say</h2>
      </div>
    </div>

    <div className="testimonial-marquee" aria-label="Client testimonials">
      <div className="testimonial-track">
        {testimonialTrack.map((t, index) => (
          <article className="testimonial-card" key={`${t.name}-${index}`}>
            <div className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <p>{t.text}</p>
            <div className="reviewer">
              <img src={t.img} alt={t.name} />
              <div>
                <h6>{t.name}</h6>
                <small>{t.role}</small>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
)

export default Testimonials
