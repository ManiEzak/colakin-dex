import React from 'react'
import { Icon } from '@iconify/react'

/* ── Problem / Bottlenecks ── */
function ProblemSection() {
  const cards = [
    {
      icon: 'lucide:clock',
      title: 'Manual Processes',
      desc: 'Developers spend 40% of their time on boilerplate and configuration instead of innovation.',
    },
    {
      icon: 'lucide:git-merge',
      title: 'Integration Complexity',
      desc: 'Fragmented toolchains and API mismatches create endless technical debt and maintenance cycles.',
      delay: '0.1s',
    },
    {
      icon: 'lucide:ship',
      title: 'Deployment Gaps',
      desc: 'Slow QA cycles and manual deployment gates prevent true continuous delivery.',
      delay: '0.2s',
    },
  ]

  return (
    <section id="features" className="bg-white py-32">
      <div className="max-w-7xl mx-auto px-6 text-center mb-20 reveal">
        <h2 className="text-5xl md:text-6xl font-[800] tracking-tight mb-6">
          Engineering{' '}
          <span className="bg-gradient-to-r from-primary-blue to-yellow-primary bg-clip-text text-transparent">
            Bottlenecks
          </span>
        </h2>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Software delivery is broken by legacy manual processes. Colakin DeX eliminates the
          friction in every stage of your development lifecycle.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map(({ icon, title, desc, delay }) => (
          <div
            key={title}
            className="glass p-10 rounded-[40px] group reveal"
            style={delay ? { transitionDelay: delay } : {}}
          >
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary-blue group-hover:text-white transition-colors duration-500">
              <Icon icon={icon} className="text-3xl" />
            </div>
            <h3 className="text-2xl font-bold mb-4">{title}</h3>
            <p className="text-slate-600 leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── Solutions Grid ── */
function SolutionsGrid() {
  const cards = [
    { icon: 'lucide:cpu',          color: 'primary-blue', title: 'AI Core',       desc: 'Self-learning models that understand your codebase and architecture patterns.' },
    { icon: 'lucide:code-2',       color: 'yellow-primary', title: 'Smart Build', desc: 'Automated code generation with zero technical debt and perfect standards compliance.', delay: '0.1s' },
    { icon: 'lucide:shield-check', color: 'primary-blue', title: 'Auto QA',       desc: 'Predictive testing that identifies edge cases before production.', delay: '0.2s' },
    { icon: 'lucide:zap',          color: 'yellow-primary', title: 'Swift Deploy', desc: 'One-click multi-cloud deployment with automated rollback and health monitoring.', delay: '0.3s' },
  ]

  return (
    <section id="solutions" className="bg-bg-surface py-32">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map(({ icon, color, title, desc, delay }) => (
          <div
            key={title}
            className={`glass p-8 rounded-3xl border-t-4 border-${color} reveal`}
            style={delay ? { transitionDelay: delay } : {}}
          >
            <Icon icon={icon} className={`text-4xl text-${color} mb-6`} />
            <h4 className="text-xl font-bold mb-3">{title}</h4>
            <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── AI Engine Dark Section ── */
function AIEngineDark() {
  return (
    <section id="solutions-dark" className="bg-navy-dark text-white py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-primary to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto px-6 text-center mb-24 reveal">
        <h2 className="text-5xl md:text-6xl font-[800] tracking-tight">
          The Autonomous{' '}
          <span className="text-yellow-primary">DeX Engine</span>
        </h2>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* SVG Connector */}
        <svg
          className="absolute top-1/2 left-0 w-full h-24 -translate-y-1/2 hidden md:block z-0"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
        >
          <path
            d="M 100 50 L 900 50"
            fill="none"
            stroke="rgba(251,191,36,0.3)"
            strokeWidth="2"
            strokeDasharray="15"
            className="dash-line"
          />
        </svg>

        <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
          {/* Input Node */}
          <div className="glass-dark p-8 rounded-3xl w-full max-w-[280px] text-center reveal">
            <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon icon="lucide:file-input" className="text-2xl text-yellow-primary" />
            </div>
            <p className="text-yellow-primary font-bold uppercase tracking-wider text-xs mb-2">Input</p>
            <h4 className="text-lg font-bold">Requirements &amp; Specs</h4>
          </div>

          {/* Core Hub */}
          <div className="relative reveal" style={{ transitionDelay: '0.2s' }}>
            <div className="absolute -inset-8 bg-yellow-primary/10 rounded-full animate-pulse" />
            <div className="w-48 h-48 bg-yellow-primary rounded-full flex flex-col items-center justify-center text-navy-dark shadow-[0_0_60px_rgba(251,191,36,0.5)] animate-glow-yellow">
              <Icon icon="lucide:brain-circuit" className="text-6xl mb-2 animate-pulse" />
              <p className="text-sm font-[900] uppercase">Core Hub</p>
            </div>
            <div className="mt-8 text-center">
              <h4 className="text-2xl font-[800] text-yellow-primary">AI Processing Hub</h4>
              <p className="text-slate-400 font-medium">Reasoning &amp; Synthesis</p>
            </div>
          </div>

          {/* Output Node */}
          <div className="glass-dark p-8 rounded-3xl w-full max-w-[280px] text-center reveal" style={{ transitionDelay: '0.4s' }}>
            <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon icon="lucide:rocket" className="text-2xl text-yellow-primary" />
            </div>
            <p className="text-yellow-primary font-bold uppercase tracking-wider text-xs mb-2">Output</p>
            <h4 className="text-lg font-bold">Production Deployments</h4>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Architect Agent ── */
function ArchitectAgent() {
  return (
    <section id="architect" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="reveal">
          <h2 className="text-5xl md:text-6xl font-[800] tracking-tight mb-8">
            Architect <span className="text-primary-blue">Agent</span>
          </h2>
          <p className="text-xl text-slate-600 mb-10 leading-relaxed">
            Generate complete system blueprints, API contracts, and cloud topology diagrams from a
            single plain-English requirement. Let AI handle the heavy structural lifting.
          </p>
          <ul className="space-y-6">
            {[
              'Visual Architecture Graph Generation',
              'Multi-Cloud Strategy Optimization',
              'Policy-as-Code Enforcement',
            ].map((item) => (
              <li key={item} className="flex items-center gap-4 font-bold text-lg text-navy-dark">
                <Icon icon="lucide:check-circle" className="text-2xl text-primary-blue" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual Panel */}
        <div className="reveal" style={{ transitionDelay: '0.2s' }}>
          <div className="glass p-4 rounded-[40px] aspect-square relative bg-slate-50 overflow-hidden shadow-2xl">
            <div className="absolute inset-0 neural-grid opacity-20" />
            <div className="relative h-full flex items-center justify-center">
              <div className="w-full max-w-md space-y-4">
                <div className="h-2 bg-primary-blue/20 rounded-full w-3/4 animate-pulse" />
                <div className="h-2 bg-yellow-primary/20 rounded-full w-1/2 animate-pulse" style={{ animationDelay: '0.5s' }} />
                <div className="grid grid-cols-3 gap-4 mt-8">
                  {['lucide:database', 'lucide:server', 'lucide:globe'].map((icon) => (
                    <div key={icon} className="h-20 bg-white rounded-2xl shadow-sm border border-primary-blue/10 flex items-center justify-center">
                      <Icon icon={icon} className="text-primary-blue text-2xl" />
                    </div>
                  ))}
                </div>
                <div className="flex justify-center mt-8">
                  <div className="w-1 h-16 bg-gradient-to-b from-primary-blue to-transparent opacity-20" />
                </div>
                <div className="h-32 bg-primary-blue/5 rounded-3xl border-2 border-dashed border-primary-blue/20 flex items-center justify-center">
                  <p className="text-primary-blue font-bold">Optimizing for AWS US-East-1...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Code Generation ── */
function CodeGenSection() {
  const codeHtml = `<span class="text-yellow-primary">class</span> <span class="text-white">DeXService</span> {
  <span class="text-slate-500">// Autonomous service bridge</span>
  <span class="text-yellow-primary">private</span> <span class="text-white">engine</span>: <span class="text-primary-blue">AIAgent</span>;

  <span class="text-yellow-primary">constructor</span>() {
    <span class="text-yellow-primary">this</span>.<span class="text-white">engine</span> = <span class="text-yellow-primary">new</span> <span class="text-primary-blue">AIAgent</span>({
      <span class="text-white">mode</span>: <span class="text-green-400">'autonomous'</span>,
      <span class="text-white">compliance</span>: <span class="text-green-400">'SOC2'</span>
    });
  }

  <span class="text-yellow-primary">public async</span> <span class="text-white">deploy</span>() {
    <span class="text-yellow-primary">await this</span>.<span class="text-white">engine</span>.<span class="text-white">synthesize</span>();
    <span class="text-yellow-primary">return this</span>.<span class="text-white">engine</span>.<span class="text-white">push</span>();
  }
}`

  const featureCards = [
    { icon: 'lucide:terminal',        title: 'Clean Code',   desc: 'Zero bloat, human-readable.' },
    { icon: 'lucide:package',         title: 'Modular',      desc: 'Strict separation of concerns.' },
    { icon: 'lucide:git-pull-request',title: 'Auto-Merge',   desc: 'Intelligent conflict resolution.' },
    { icon: 'lucide:refresh-cw',      title: 'Refactoring',  desc: 'Continuous performance tuning.' },
  ]

  return (
    <section className="bg-bg-surface py-32">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Code Block */}
        <div className="reveal order-2 lg:order-1">
          <div className="bg-navy-dark rounded-[40px] p-8 shadow-2xl font-mono text-sm leading-relaxed relative group overflow-hidden border border-white/10">
            <div className="absolute top-4 left-6 flex gap-1.5 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-400/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/50" />
              <div className="w-3 h-3 rounded-full bg-green-400/50" />
            </div>
            <pre className="mt-4">
              <code dangerouslySetInnerHTML={{ __html: codeHtml }} />
            </pre>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="reveal order-1 lg:order-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {featureCards.map(({ icon, title, desc }) => (
            <div key={title} className="glass p-6 rounded-3xl flex items-start gap-4">
              <div className="w-12 h-12 bg-primary-blue/10 rounded-xl flex items-center justify-center shrink-0">
                <Icon icon={icon} className="text-primary-blue text-xl" />
              </div>
              <div>
                <h5 className="font-bold mb-1">{title}</h5>
                <p className="text-slate-500 text-xs">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── QA & Deployment ── */
function QADeploySection() {
  const qaItems = [
    { icon: 'lucide:check-circle-2', iconClass: 'text-green-500', title: 'Unit Tests Passing', sub: '1,402 of 1,402', badge: '100% SUCCESS', badgeClass: 'bg-green-100 text-green-700' },
    { icon: 'lucide:shield-search',  iconClass: 'text-primary-blue animate-pulse', title: 'Security Scanning', sub: 'Deep audit in progress...', badge: 'RUNNING', badgeClass: 'bg-primary-blue/10 text-primary-blue' },
    { icon: 'lucide:layers',         iconClass: 'text-yellow-primary', title: 'Deploy Ready', sub: 'AWS + GCP + Azure', badge: 'QUEUED', badgeClass: 'bg-yellow-primary/10 text-yellow-primary' },
  ]

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass p-12 lg:p-20 rounded-[60px] grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* QA List */}
          <div className="reveal">
            <h2 className="text-4xl md:text-5xl font-[800] tracking-tight mb-12">
              Autonomous <span className="text-primary-blue">QA Pipeline</span>
            </h2>
            <div className="space-y-6">
              {qaItems.map(({ icon, iconClass, title, sub, badge, badgeClass }) => (
                <div key={title} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-4">
                    <Icon icon={icon} className={`text-2xl ${iconClass}`} />
                    <div>
                      <p className="font-bold">{title}</p>
                      <p className="text-xs text-slate-500">{sub}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 ${badgeClass} rounded-full text-[10px] font-bold tracking-widest`}>
                    {badge}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Circular Progress */}
          <div className="reveal flex justify-center" style={{ transitionDelay: '0.2s' }}>
            <div className="relative w-64 h-64 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="50%" cy="50%" r="110" fill="none" stroke="#f1f5f9" strokeWidth="12" />
                <circle
                  cx="50%" cy="50%" r="110"
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="12"
                  strokeDasharray="691"
                  strokeDashoffset="150"
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <h4 className="text-5xl font-extrabold text-navy-dark">82%</h4>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Global Sync</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Export all features as one component ── */
export default function FeaturesSection() {
  return (
    <>
      <ProblemSection />
      <SolutionsGrid />
      <AIEngineDark />
      <ArchitectAgent />
      <CodeGenSection />
      <QADeploySection />
    </>
  )
}
