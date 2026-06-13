import React from 'react'
import { Icon } from '@iconify/react'

const TESTIMONIALS = [
  {
    quote:
      '"Colakin DeX reduced our deployment cycles from 2 weeks to 4 hours. Absolutely transformative for our engineering org."',
    initials: 'SC',
    name: 'Sarah Chen',
    role: 'VP Engineering, TechNova Global',
  },
  {
    quote:
      '"The autonomous architecture generation saved us 3 months of design work on our microservices migration."',
    initials: 'MJ',
    name: 'Marcus Johnson',
    role: 'CTO, CloudScale Inc',
    delay: '0.1s',
  },
  {
    quote:
      '"SOC 2 compliance and 99.9% uptime SLA gave our security team the confidence to approve enterprise rollout."',
    initials: 'PP',
    name: 'Priya Patel',
    role: 'Head of Infrastructure, Fintek Corp',
    delay: '0.2s',
  },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-bg-surface py-32">
      <div className="max-w-7xl mx-auto px-6 text-center mb-20 reveal">
        <h2 className="text-5xl font-[800] tracking-tight">
          Trusted by <span className="text-primary-blue">Enterprise Teams</span>
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map(({ quote, initials, name, role, delay }) => (
          <div
            key={name}
            className="glass p-10 rounded-[40px] flex flex-col reveal"
            style={delay ? { transitionDelay: delay } : {}}
          >
            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Icon key={i} icon="lucide:star" className="text-yellow-primary" />
              ))}
            </div>

            <p className="text-slate-600 italic mb-8 leading-relaxed">{quote}</p>

            <div className="mt-auto flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-blue flex items-center justify-center text-white font-bold">
                {initials}
              </div>
              <div>
                <p className="font-bold">{name}</p>
                <p className="text-xs text-slate-400">{role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
