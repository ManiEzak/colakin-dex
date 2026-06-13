import React from 'react'
import { Icon } from '@iconify/react'

const LOGO_URL =
  'https://vgbujcuwptvheqijyjbe.supabase.co/storage/v1/object/public/hmac-uploads/uploads/60e4aa24-3714-412e-ad49-56b487415a76/1781261206780-990ecbca/colakin_logo2.7d7c0c86.svg'

const PRODUCT_LINKS = ['Architect Agent', 'Code Builder', 'Auto QA', 'Smart Deploy']
const COMPANY_LINKS = ['About Us', 'Careers', 'Security', 'Legal']

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-20">

        {/* Brand */}
        <div className="lg:col-span-5">
          <img src={LOGO_URL} alt="Colakin DeX Logo" className="h-10 mb-8" />
          <p className="text-slate-500 max-w-sm mb-8 leading-relaxed font-medium">
            The world's first autonomous AI engineering agent for global enterprise. Transform your
            delivery lifecycle today.
          </p>
          <div className="flex gap-6">
            {[
              { icon: 'lucide:twitter',  id: 'social-twitter'  },
              { icon: 'lucide:linkedin', id: 'social-linkedin' },
              { icon: 'lucide:github',   id: 'social-github'   },
            ].map(({ icon, id }) => (
              <a
                key={id}
                href="#"
                id={id}
                className="text-slate-400 hover:text-primary-blue transition-colors text-2xl"
              >
                <Icon icon={icon} />
              </a>
            ))}
          </div>
        </div>

        {/* Product */}
        <div className="lg:col-span-2">
          <h6 className="font-bold mb-6">Product</h6>
          <ul className="space-y-4 text-slate-500 font-medium">
            {PRODUCT_LINKS.map((label) => (
              <li key={label} className="hover:text-primary-blue transition-colors">
                <a href="#">{label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div className="lg:col-span-2">
          <h6 className="font-bold mb-6">Company</h6>
          <ul className="space-y-4 text-slate-500 font-medium">
            {COMPANY_LINKS.map((label) => (
              <li key={label} className="hover:text-primary-blue transition-colors">
                <a href="#">{label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Subscribe */}
        <div className="lg:col-span-3">
          <h6 className="font-bold mb-6">Subscribe</h6>
          <div className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="your@email.com"
              className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-4 focus:ring-primary-blue/5"
            />
            <button
              id="footer-subscribe-btn"
              className="bg-primary-blue text-white font-bold py-3 rounded-xl hover:bg-secondary-blue transition-colors"
            >
              Get Updates
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-sm font-medium">
        <p>© 2025 Colakin Technologies. All rights reserved.</p>
        <div className="flex gap-8">
          {['Terms', 'Privacy', 'Cookies'].map((link) => (
            <a key={link} href="#" className="hover:text-primary-blue transition-colors">
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
