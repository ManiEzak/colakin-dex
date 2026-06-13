import React, { useState, useEffect } from 'react'
import { Icon } from '@iconify/react'

const LOGO_URL =
  'https://vgbujcuwptvheqijyjbe.supabase.co/storage/v1/object/public/hmac-uploads/uploads/60e4aa24-3714-412e-ad49-56b487415a76/1781261206780-990ecbca/colakin_logo2.7d7c0c86.svg'

const NAV_LINKS = [
  { label: 'Features',   href: '#features'   },
  { label: 'Solutions',  href: '#solutions'  },
  { label: 'Enterprise', href: '#enterprise' },
  { label: 'Pricing',    href: '#pricing'    },
  { label: 'Docs',       href: '#docs'       },
]

export default function Navbar() {
  const [bannerVisible, setBannerVisible] = useState(
    !localStorage.getItem('colakin-banner-dismissed')
  )
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled]     = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const dismissBanner = () => {
    setBannerVisible(false)
    localStorage.setItem('colakin-banner-dismissed', 'true')
  }

  const closeDrawer = () => setDrawerOpen(false)

  return (
    <>
      {/* ── Announcement Banner ── */}
      {bannerVisible && (
        <div
          id="announcement-banner"
          className="bg-primary-blue text-white py-3 px-4 text-center text-sm md:text-base font-bold relative z-[60] transform transition-transform duration-500 overflow-hidden"
        >
          <a href="#" className="inline-flex items-center gap-2">
            <span>🚀 Colakin DeX v2.0 Now Live — Enterprise AI Agents for Scale</span>
            <Icon icon="lucide:arrow-right" />
          </a>
          <button
            onClick={dismissBanner}
            className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70"
            aria-label="Dismiss"
          >
            <Icon icon="lucide:x" className="text-xl" />
          </button>
        </div>
      )}

      {/* ── Sticky Navbar ── */}
      <header
        id="main-nav"
        className={`sticky top-0 w-full z-50 bg-white/88 backdrop-blur-2xl border-b border-primary-blue/10 transition-shadow duration-300 ${
          scrolled ? 'shadow-xl shadow-primary-blue/5' : ''
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <a href="#" className="flex-shrink-0">
              <img src={LOGO_URL} alt="Colakin DeX Logo" className="h-10" />
            </a>
            <ul className="hidden lg:flex items-center gap-8 text-slate-600 font-semibold">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="hover:text-primary-blue transition-colors relative group"
                  >
                    {label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-blue transition-all group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="#"
              className="hidden sm:block font-semibold text-slate-600 hover:text-primary-blue"
            >
              Sign in
            </a>
            <a
              href="#"
              className="bg-primary-blue text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-secondary-blue transition-all hover:scale-105 shadow-lg shadow-primary-blue/20"
            >
              Connect
              <Icon icon="lucide:arrow-right" />
            </a>
            <button
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden text-slate-600 text-3xl"
            >
              <Icon icon="lucide:menu" />
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile Drawer ── */}
      <div
        id="mobile-drawer"
        className={`fixed inset-0 z-[100] bg-white transition-transform duration-500 lg:hidden ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-12">
            <img src={LOGO_URL} className="h-8" alt="logo" />
            <button onClick={closeDrawer} className="text-3xl">
              <Icon icon="lucide:x" />
            </button>
          </div>
          <ul className="flex flex-col gap-8 text-2xl font-bold text-slate-800">
            {['Features', 'Solutions', 'Enterprise', 'Pricing'].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} onClick={closeDrawer}>
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-4">
            <a href="#" className="w-full py-5 text-center font-bold text-xl border border-slate-200 rounded-2xl">
              Sign in
            </a>
            <a href="#" className="w-full py-5 text-center font-bold text-xl bg-primary-blue text-white rounded-2xl">
              Start your AI journey
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
