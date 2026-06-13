import React, { useEffect } from 'react'
import Navbar              from './components/Navbar'
import HeroSection         from './components/HeroSection'
import FeaturesSection     from './components/FeaturesSection'
import StatsSection        from './components/StatsSection'
import TestimonialsSection from './components/TestimonialsSection'
import PricingSection      from './components/PricingSection'
import DemoBooking         from './components/DemoBooking'
import Footer              from './components/Footer'

export default function App() {
  // Scroll Reveal Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    // Observe after a short delay so all components have mounted
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    }, 100)

    return () => {
      clearTimeout(timer)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <StatsSection />
        <TestimonialsSection />
        <PricingSection />
        <DemoBooking />
      </main>
      <Footer />
    </div>
  )
}
