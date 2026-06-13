/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-blue': '#2563EB',
        'secondary-blue': '#1E40AF',
        'yellow-primary': '#FBBF24',
        'yellow-light': '#FDE68A',
        'bg-white': '#FFFFFF',
        'bg-surface': '#F1F5F9',
        'bg-surface-2': '#E2E8F0',
        'navy-dark': '#1E1B4B',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      borderRadius: {
        'card': '40px',
        'btn': '16px',
      },
    },
  },
  plugins: [],
}
