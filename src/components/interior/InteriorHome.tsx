import './interior.css'
import Header from './layout/Header'
import Footer from './layout/Footer'
import HeroSection from './sections/HeroSection'
import PortfolioSection from './sections/PortfolioSection'
import BrandSection from './sections/BrandSection'
import ServiceSection from './sections/ServiceSection'
import PromoSection from './sections/PromoSection'
import ProcessSection from './sections/ProcessSection'

export default function InteriorHome() {
  return (
    <div className="interior-home min-h-screen" style={{ fontFamily: "'Pretendard Variable', -apple-system, sans-serif" }}>
      <Header />
      <main>
        <HeroSection />
        <PortfolioSection />
        <BrandSection />
        <ServiceSection />
        <PromoSection />
        <ProcessSection />
      </main>
      <Footer />
    </div>
  )
}
