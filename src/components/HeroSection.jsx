import React from 'react'
import { Icon } from '@iconify/react'

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative pt-20 pb-32 overflow-visible hero-gradient neural-grid"
    >
      {/* Floating Background Orbs */}
      <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-primary-blue/5 blur-[150px] animate-float-orb z-0" />
      <div
        className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-yellow-primary/5 blur-[120px] animate-float-orb z-0"
        style={{ animationDelay: '-10s' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* ── Left: Hero Content ── */}
        <div className="reveal relative overflow-visible">
          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-yellow-light text-[#92400E] font-bold rounded-full mb-8 animate-glow-yellow border border-yellow-primary/30 shadow-lg">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#92400E] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#92400E]" />
            </span>
            ⚡ ENTERPRISE READY AI
          </div>

          {/* Headline */}
          <h1 className="text-[56px] lg:text-[76px] font-[800] leading-[1.05] tracking-tight mb-8">
            <span className="text-secondary-blue">Seamless automation,</span>
            <br />
            <span className="text-navy-dark">powered by</span>
            <br />
            <span className="bg-gradient-to-r from-primary-blue to-yellow-primary bg-clip-text text-transparent">
              next-gen AI agents
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
            Deploy autonomous AI agents that handle complex engineering tasks from architecture
            design to multi-cloud deployment. Orchestrate your enterprise lifecycle with agentic
            precision.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-6 mb-12">
            <a
              href="#demo-booking"
              className="px-10 py-5 bg-primary-blue text-white rounded-2xl font-bold flex items-center gap-3 animate-pulse-glow hover:bg-secondary-blue transition-all transform hover:scale-105 group"
            >
              Start your AI journey
              <Icon icon="lucide:zap" className="text-xl group-hover:rotate-12 transition-transform" />
            </a>
            <a
              href="#"
              className="px-10 py-5 border-2 border-primary-blue text-primary-blue rounded-2xl font-bold hover:bg-primary-blue hover:text-white transition-all transform hover:scale-105"
            >
              Watch Demo ▷
            </a>
          </div>

          {/* Trust Row */}
          <div className="flex flex-wrap items-center gap-8 text-sm font-semibold text-slate-500">
            <span className="flex items-center gap-2">
              <Icon icon="lucide:check-circle" className="text-primary-blue text-lg" />
              No credit card required
            </span>
            <span className="flex items-center gap-2">
              <Icon icon="lucide:shield-check" className="text-primary-blue text-lg" />
              🔒 SOC 2 Certified
            </span>
            <span className="flex items-center gap-2">
              <Icon icon="lucide:activity" className="text-primary-blue text-lg" />
              ⚡ 99.9% Uptime
            </span>
          </div>

          {/* Floating Chips */}
          <div className="absolute hidden lg:block left-[45%] top-[20%] translate-x-0 animate-float-badge z-[50]">
            <div className="glass px-6 py-3 rounded-full flex items-center gap-2 text-sm font-bold border-primary-blue/20 bg-white/90 backdrop-blur-md shadow-[0_4px_16px_rgba(37,99,235,0.15)]">
              <Icon icon="lucide:bot" className="text-primary-blue" />
              🤖 AI task
            </div>
          </div>
          <div
            className="absolute hidden lg:block left-1/2 bottom-0 animate-float-badge"
            style={{ animationDelay: '-1.5s' }}
          >
            <div className="glass px-6 py-3 rounded-full flex items-center gap-2 text-sm font-bold border-primary-blue/20">
              <Icon icon="lucide:rocket" className="text-primary-blue" />
              🚀 Auto Deploy
            </div>
          </div>
          <div
            className="absolute hidden lg:block -right-8 top-1/2 animate-float-badge"
            style={{ animationDelay: '-2.5s' }}
          >
            <div className="glass px-6 py-3 rounded-full flex items-center gap-2 text-sm font-bold border-primary-blue/20">
              <Icon icon="lucide:check-circle" className="text-primary-blue" />
              ✅ Zero Downtime
            </div>
          </div>
        </div>

        {/* ── Right: Hero Form ── */}
        <div className="reveal" style={{ transitionDelay: '0.2s' }}>
          <div className="glass p-8 rounded-[40px] relative z-[10]">
            <div className="flex justify-between items-center mb-8">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-blue-400" />
              </div>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                Initialize AI Project
              </span>
            </div>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Project Name</label>
                <input
                  type="text"
                  placeholder="e.g. Nexus Core Engine"
                  className="w-full bg-slate-50 border border-bg-surface-2 rounded-xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-primary-blue/10 transition-all font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Work Email</label>
                <input
                  type="email"
                  placeholder="name@company.com"
                  className="w-full bg-slate-50 border border-bg-surface-2 rounded-xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-primary-blue/10 transition-all font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Architecture Scope</label>
                <select className="w-full bg-slate-50 border border-bg-surface-2 rounded-xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-primary-blue/10 transition-all font-medium appearance-none">
                  <option>Microservices Mesh</option>
                  <option>Event-Driven</option>
                  <option>Serverless</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Requirements</label>
                <textarea
                  placeholder="Describe your technical requirements..."
                  rows={3}
                  className="w-full bg-slate-50 border border-bg-surface-2 rounded-xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-primary-blue/10 transition-all font-medium resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-5 bg-primary-blue text-white rounded-xl font-bold text-lg shadow-xl shadow-primary-blue/30 hover:bg-secondary-blue transition-all active:scale-95"
              >
                Generate Architecture Plan
              </button>
            </form>

            {/* Chat Bot Floating Badge */}
            <div
              className="absolute left-[38%] bottom-[15%] translate-x-0 animate-float-badge z-[50]"
              style={{ animationDelay: '-1s' }}
            >
              <div className="glass px-6 py-3 rounded-full flex items-center gap-3 border-primary-blue/20 bg-white/90 backdrop-blur-md shadow-[0_4px_16px_rgba(37,99,235,0.15)]">
                <div className="w-8 h-8 bg-primary-blue rounded-lg flex items-center justify-center text-white">
                  <Icon icon="lucide:message-square-plus" className="text-sm" />
                </div>
                <p className="text-sm font-extrabold text-secondary-blue">Chat bot ↗</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
