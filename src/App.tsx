import './index.css'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import HeroSection from './components/sections/HeroSection'
import StatsSection from './components/sections/StatsSection'
import ServicesSection from './components/sections/ServicesSection'
import IndustrySection from './components/sections/IndustrySection'
import ProcessSection from './components/sections/ProcessSection'
import TestimonialsSection from './components/sections/TestimonialsSection'
import PricingSection from './components/sections/PricingSection'
import AboutSection from './components/sections/AboutSection'
import FAQSection from './components/sections/FAQSection'
import ContactSection from './components/sections/ContactSection'
import CtaSection from './components/sections/CtaSection'
import FloatingCTA from './components/ui/FloatingCTA'
import ScrollToTop from './components/ui/ScrollToTop'

function App() {
  return (
    <div className="min-h-screen font-sans">
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <ServicesSection />
        <IndustrySection />
        <ProcessSection />
        <TestimonialsSection />
        <PricingSection />
        <AboutSection />
        <FAQSection />
        <CtaSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingCTA />
      <ScrollToTop />
    </div>
  )
}

export default App
