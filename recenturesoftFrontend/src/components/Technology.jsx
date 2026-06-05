const techs = [
  { img: 'https://www.recenturesoft.com/uploads/technology/e72d671ab215c710b4080a6a8118261d.png', label: 'Java' },
  { img: 'https://www.recenturesoft.com/uploads/technology/272072dc69a40dc84a66abfd0adbbff0.png', label: 'Laravel' },
  { img: 'https://www.recenturesoft.com/uploads/technology/cd45380b677bc327640556078a25c79c.png', label: 'Prestashop' },
  { img: 'https://www.recenturesoft.com/uploads/technology/3513303893e09386d40caba1d2b7c88d.png', label: 'NodeJS' },
  { img: 'https://www.recenturesoft.com/uploads/technology/210b5f51a432aea0b9351b6d83e91f76.png', label: 'OpenCart' },
  { img: 'https://www.recenturesoft.com/uploads/technology/d3c4296b11c7771fba47e00b91d51302.png', label: 'Magento' },
  { img: 'https://www.recenturesoft.com/uploads/technology/87028a035818dae7f92d7f7a3ffc99f4.png', label: 'Angularjs Development' },
  { img: 'https://www.recenturesoft.com/uploads/technology/cc486086153290846a3d5af839276d48.png', label: 'Bootstrap' },
]

const Technology = () => (
  <section className="tech-section">
    <div className="container">
      <div className="text-center mb-5">
        <h2 className="section-title">What does Recenturesoft Infotech have to offer?</h2>
        <p className="text-muted mx-auto" style={{ maxWidth: 780, fontSize: 15 }}>
          Recenturesoft Infotech offers a wide array of software solutions and also hold professional
          expertise in the following technologies that assist us to transform your business's vision into reality.
        </p>
      </div>

      <div className="row g-3 justify-content-center">
        {techs.map(tech => (
          <div className="col-6 col-sm-4 col-md-3 col-lg-2" key={tech.label}>
            <div className="tech-card">
              <img className="tech-icon-img" src={tech.img} alt={tech.label} />
              <h6>{tech.label}</h6>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Technology
