import './styles/global.css'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import HeroSlider from './components/HeroSlider'
import About from './components/About'
import Services from './components/Services'
import PortfolioFeature from './components/PortfolioFeature'
import Technology from './components/Technology'
import SkillsSection from './components/SkillsSection'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import Blog from './components/Blog'
import Clients from './components/Clients'
import ContactCTA from './components/ContactCTA'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <TopBar />
      <Navbar />
      <HeroSlider />
      <About />
      <Services />
      <PortfolioFeature />
      <Technology />
      <SkillsSection />
      <Testimonials />
      <Stats />
      <Blog />
      <Clients />
      <ContactCTA />
      <Footer />

      {/* WhatsApp float button */}
      <a
        href="https://wa.me/917770003288"
        target="_blank"
        rel="noreferrer"
        style={{
          position: 'fixed', bottom: 24, right: 24,
          width: 54, height: 54,
          background: '#25d366',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 26, color: '#fff',
          boxShadow: '0 4px 16px rgba(37,211,102,.5)',
          zIndex: 9999,
          transition: 'transform .2s',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        <i className="bi bi-whatsapp" />
      </a>
    </>
  )
}

export default App
