# Colakin DeX — React + Vite

Superdesign HTML → React + Vite conversion. All content preserved 1:1.

## Project Structure

```
colakin-dex/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css            ← all custom CSS (glass, animations, reveal)
    └── components/
        ├── Navbar.jsx           ← banner + sticky nav + mobile drawer
        ├── HeroSection.jsx      ← hero form + floating badges
        ├── FeaturesSection.jsx  ← bottlenecks + solutions + AI engine + architect + code gen + QA
        ├── StatsSection.jsx     ← count-up animation stats
        ├── TestimonialsSection.jsx
        ├── PricingSection.jsx   ← monthly/annual toggle
        ├── DemoBooking.jsx
        └── Footer.jsx
```

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

## Dependencies

- `react` + `react-dom` — UI framework
- `@iconify/react` — icons (replaces iconify-icon web component)
- `tailwindcss` — utility CSS (same config as original)
- `vite` — build tool
