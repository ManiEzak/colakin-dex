import React from 'react'
import { Icon } from '@iconify/react'

const CONTACT_ITEMS = [
  {
    icon: 'lucide:mail',
    iconBg: 'bg-primary-blue',
    iconColor: 'text-white',
    label: 'Email Us',
    value: 'enterprise@colakin.io',
  },
  {
    icon: 'lucide:calendar',
    iconBg: 'bg-yellow-primary',
    iconColor: 'text-navy-dark',
    label: 'Calendar',
    value: '30-min Architecture Review',
  },
]

export default function DemoBooking() {
  return (
    <section id="demo-booking" className="bg-navy-dark text-white py-32">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* ── Left: Info ── */}
        <div className="reveal">
          <h2 className="text-5xl md:text-6xl font-[800] tracking-tight mb-8">
            Book a <span className="text-yellow-primary">Demo</span>
          </h2>
          <p className="text-xl text-slate-400 mb-12 max-w-lg">
            Schedule an enterprise assessment. See how Colakin DeX accelerates your engineering
            velocity.
          </p>

          <div className="space-y-8">
            {CONTACT_ITEMS.map(({ icon, iconBg, iconColor, label, value }) => (
              <div key={label} className="flex items-center gap-6">
                <div className={`w-16 h-16 ${iconBg} rounded-2xl flex items-center justify-center`}>
                  <Icon icon={icon} className={`text-3xl ${iconColor}`} />
                </div>
                <div>
                  <p className="text-slate-400 font-bold text-xs uppercase">{label}</p>
                  <p className="text-xl font-bold">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: Form ── */}
        <div className="reveal" style={{ transitionDelay: '0.2s' }}>
          <div className="glass-dark p-10 rounded-[40px] border-white/5">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">First Name</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-blue text-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400">Last Name</label>
                  <input
                    type="text"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-blue text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400">Work Email</label>
                <input
                  type="email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-blue text-white"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400">Project Details</label>
                <textarea
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary-blue text-white resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-5 bg-primary-blue text-white rounded-2xl font-bold text-lg hover:bg-secondary-blue transition-all active:scale-95"
              >
                Request Enterprise Access
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
