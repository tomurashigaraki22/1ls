/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'card-dark': 'rgba(10, 10, 10, 0.85)',
        'card-darker': 'rgba(5, 5, 5, 0.9)',
        'card-border': 'rgba(255, 255, 255, 0.08)',
        'card-border-hover': 'rgba(0, 162, 255, 0.4)',
      },
      backdropBlur: {
        'card': '20px',
        'card-heavy': '30px',
      },
      boxShadow: {
        'card-3d': `
          0 25px 50px -12px rgba(0, 0, 0, 0.8),
          0 8px 16px -4px rgba(0, 0, 0, 0.6),
          inset 0 2px 4px rgba(255, 255, 255, 0.05),
          inset 0 -2px 4px rgba(0, 0, 0, 0.4)
        `,
        'card-3d-hover': `
          0 35px 70px -12px rgba(0, 0, 0, 0.9),
          0 12px 24px -4px rgba(0, 0, 0, 0.7),
          0 0 40px rgba(0, 162, 255, 0.3),
          inset 0 2px 6px rgba(255, 255, 255, 0.08),
          inset 0 -2px 6px rgba(0, 0, 0, 0.5)
        `,
        'glow': '0 0 30px rgba(0, 162, 255, 0.7)',
      },
    },
  },
  plugins: [],
}