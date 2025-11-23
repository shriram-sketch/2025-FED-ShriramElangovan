import { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import EcosystemSection from '../components/EcosystemSection'
import FeaturesSection from '../components/FeaturesSection'
import HowItWorksSection from '../components/HowItWorksSection'
import TestimonialsSection from '../components/TestimonialsSection'
import PricingSection from '../components/PricingSection'
import FAQSection from '../components/FAQSection'
import PartnersSection from '../components/PartnersSection'
import ContactSection from '../components/ContactSection'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const HomePage = () => {
  useEffect(() => {
    // set body classes to match HTML
    document.body.className = 'bg-background-2 shadow-7'
    
    // calculate header height for scroll offset
    const updateHeaderOffset = () => {
      const header = document.querySelector('.header-one')
      if (header) {
        const height = header.getBoundingClientRect().height
        document.documentElement.style.setProperty('--header-offset', `${Math.round(height)}px`)
      }
    }

    updateHeaderOffset()
    window.addEventListener('resize', updateHeaderOffset)

    return () => {
      window.removeEventListener('resize', updateHeaderOffset)
      document.body.className = ''
    }
  }, [])

  return (
    <div className="bg-background-2 shadow-7 overflow-x-hidden">
      <Header />
      <main className="overflow-x-hidden">
        <Hero />
        <EcosystemSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
        <PartnersSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default HomePage

