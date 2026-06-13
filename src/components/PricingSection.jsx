import React, { useState } from 'react'
import { Icon } from '@iconify/react'

const PLANS = [
  {
    name: 'Starter',
    subtitle: 'For growing teams',
    monthlyPrice: 49,
    featured: false,
    features: [
      { label: '5 AI agents',       active: true  },
      { label: '10 deployments/mo', active: true  },
      { label: 'Email support',     active: true  },
      { label: 'Basic analytics',   active: false },
    ],
    cta: 'Start Free Trial',
    ctaClass:
      'block w-full py-4 text-center border-2 border-primary-blue text-primary-blue rounded-2xl font-bold hover:bg-primary-blue hover:text-white transition-all',
  },
  {
    name: 'Professional',
    subtitle: 'For scaling companies',
    monthlyPrice: 199,
    featured: true,
    features: [
      { label: 'Unlimited agents',      active: true },
      { label: '100 deployments/mo',    active: true },
      { label: 'Priority support',      active: true },
      { label: 'Advanced analytics',    active: true },
    ],
    cta: 'Get Started',
    ctaClass:
      'block w-full py-5 text-center bg-white text-primary-blue rounded-2xl font-extrabold text-lg shadow-xl shadow-black/20 hover:scale-105 transition-all active:scale-95',
  },
  {
    name: 'Enterprise',
    subtitle: 'For Fortune 500',
    monthlyPrice: null,
    featured: false,
    features: [
      { label: 'Everything in Pro',       active: true },
      { label: 'Dedicated AI cluster',    active: true },
      { label: 'SLA guarantee',           active: true },
      { label: 'SSO/SAML integration',    active: true },
    ],
    cta: 'Contact Sales',
    ctaClass:
      'block w-full py-4 text-center border-2 border-primary-blue text-primary-blue rounded-2xl font-bold hover:bg-primary-blue hover:text-white transition-all',
  },
]

export default function PricingSection() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="py-32 bg-white">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 text-center mb-16 reveal">
        <h2 className="text-5xl font-[800] tracking-tight mb-8">
          Simple Enterprise <span className="text-primary-blue">Pricing</span>
        </h2>
        <div className="inline-flex items-center gap-4 bg-slate-50 p-1 rounded-2xl border border-slate-200">
          <button
            onClick={() => setAnnual(false)}
            className={`px-6 py-2 rounded-xl font-bold text-sm transition-all ${
              !annual ? 'bg-white shadow-md' : 'text-slate-500 hover:text-primary-blue'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setAnnual(true)}
            className={`px-6 py-2 rounded-xl font-bold text-sm transition-all relative ${
              annual ? 'bg-white shadow-md' : 'text-slate-500 hover:text-primary-blue'
            }`}
          >
            Annual
            <span className="absolute -top-6 -right-4 bg-yellow-light text-[#92400E] px-2 py-0.5 rounded-lg text-[10px] whitespace-nowrap">
              SAVE 25%
            </span>
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        {PLANS.map(({ name, subtitle, monthlyPrice, featured, features, cta, ctaClass }, idx) => {
          const price = monthlyPrice
            ? annual
              ? Math.round(monthlyPrice * 0.75)
              : monthlyPrice
            : null

          return (
            <div
              key={name}
              className={`reveal ${
                featured
                  ? 'bg-primary-blue p-12 rounded-[40px] text-white shadow-2xl relative scale-105 z-10'
                  : 'glass p-10 rounded-[40px]'
              }`}
              style={idx > 0 ? { transitionDelay: `${idx * 0.1}s` } : {}}
            >
              {featured && (
                <div className="absolute -top-4 right-10 bg-yellow-primary text-navy-dark px-4 py-1 rounded-full font-bold text-xs uppercase tracking-widest">
                  Most Popular
                </div>
              )}

              <h4 className="text-2xl font-bold mb-2">{name}</h4>
              <p className={`text-sm mb-6 ${featured ? 'text-white/70' : 'text-slate-500'}`}>
                {subtitle}
              </p>

              <div className="text-5xl font-extrabold mb-8">
                {price !== null ? (
                  <>
                    ${price}
                    <span className={`text-lg font-normal ${featured ? 'text-white/50' : 'text-slate-400'}`}>
                      /mo
                    </span>
                  </>
                ) : (
                  'Custom'
                )}
              </div>

              <ul className="space-y-4 mb-10">
                {features.map(({ label, active }) => (
                  <li
                    key={label}
                    className={`flex items-center gap-3 text-sm font-semibold ${
                      !active ? 'text-slate-400' : ''
                    }`}
                  >
                    <Icon
                      icon="lucide:check"
                      className={`${
                        featured
                          ? 'text-yellow-primary text-xl'
                          : active
                          ? 'text-primary-blue'
                          : 'text-slate-200'
                      }`}
                    />
                    {label}
                  </li>
                ))}
              </ul>

              <a href="#" className={ctaClass}>
                {cta}
              </a>
            </div>
          )
        })}
      </div>
    </section>
  )
}
