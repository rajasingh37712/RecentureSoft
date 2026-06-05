const clientNums = ['10', '01', '02', '03', '04', '05', '06', '07', '08', '09']
const clientTrack = [...clientNums, ...clientNums]

const Clients = () => (
  <section className="clients-section">
    <div className="container">
      <div className="text-center mb-4">
        <span className="section-label">Our Clients</span>
        <h5 className="fw-bold text-dark">Trusted by Leading Businesses</h5>
      </div>
    </div>

    <div className="clients-marquee" aria-label="Recenturesoft client logos">
      <div className="clients-track">
        {clientTrack.map((n, index) => (
          <a className="client-logo-card" href="#" key={`${n}-${index}`}>
            <img
              src={`https://www.recenturesoft.com/assets/images/clients/${n}.webp`}
              alt={`client-${n}`}
              className="client-logo"
            />
          </a>
        ))}
      </div>
    </div>
  </section>
)

export default Clients
