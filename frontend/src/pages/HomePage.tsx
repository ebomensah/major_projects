import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import ServiceHighlights from '../components/ServiceHighlights'
import Footer from '../components/Footer'

const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <ServiceHighlights />
      <Footer />
    </div>
  )
}

export default HomePage
