import React, { useEffect, useRef } from 'react'

function animateCountUp(el, end) {
  let current = 0
  const duration = 2000
  const stepTime = 20
  const steps = duration / stepTime
  const increment = end / steps
  const isDecimal = end % 1 !== 0

  const timer = setInterval(() => {
    current += increment
    if (current >= end) {
      el.textContent = end + (isDecimal ? '%' : '+')
      clearInterval(timer)
    } else {
      el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + (isDecimal ? '%' : '+')
    }
  }, stepTime)
}

export default function StatsSection() {
  const sectionRef = useRef(null)
  const animated   = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated.current) {
            animated.current = true
            sectionRef.current?.querySelectorAll('[data-value]').forEach((el) => {
              const val = parseFloat(el.getAttribute('data-value'))
              animateCountUp(el, val)
            })
          }
        })
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="bg-gradient-to-br from-secondary-blue to-navy-dark py-24 text-white"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center items-center">
        <div className="reveal">
          <h3 className="text-7xl font-[800] text-yellow-primary mb-2 count-up" data-value="500">
            0
          </h3>
          <p className="text-white/70 font-semibold text-lg">Enterprise Clients</p>
        </div>

        <div className="hidden lg:block w-px h-20 bg-white/10" />

        <div className="reveal" style={{ transitionDelay: '0.1s' }}>
          <h3 className="text-7xl font-[800] text-yellow-primary mb-2 count-up" data-value="99.9">
            0
          </h3>
          <p className="text-white/70 font-semibold text-lg">Uptime SLA</p>
        </div>

        <div className="hidden lg:block w-px h-20 bg-white/10" />

        <div className="reveal" style={{ transitionDelay: '0.2s' }}>
          <h3 className="text-7xl font-[800] text-yellow-primary mb-2 count-up" data-value="10">
            0
          </h3>
          <p className="text-white/70 font-semibold text-lg">Faster Delivery</p>
        </div>

        <div className="hidden lg:block w-px h-20 bg-white/10" />

        <div className="reveal" style={{ transitionDelay: '0.3s' }}>
          <h3 className="text-7xl font-[800] text-yellow-primary mb-2">$2.4M</h3>
          <p className="text-white/70 font-semibold text-lg">Avg Annual Savings</p>
        </div>
      </div>
    </section>
  )
}
