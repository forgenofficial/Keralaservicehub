/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lime: {
          neon: '#a3e635',
          bright: '#bef264',
          accent: '#84cc16',
          dark: '#4d7c0f'
        },
        kerala: {
          dark: '#000000',
          navy: '#09090b',
          emerald: '#18181b',
          primary: '#a3e635',    // Electric Lime Green
          accent: '#bef264',
          light: '#d9f99d',
          pale: '#f7fee7',
          gold: '#a3e635',
          goldHover: '#84cc16',
          card: '#ffffff',
          surface: '#000000'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        malayalam: ['Manjari', 'Gayathri', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 20px 40px -15px rgba(0, 0, 0, 0.08), 0 0 1px 1px rgba(0, 0, 0, 0.05)',
        'premium-hover': '0 25px 50px -12px rgba(0, 0, 0, 0.15), 0 0 1px 1px rgba(163, 230, 53, 0.3)',
        'lime-glow': '0 0 25px -5px rgba(163, 230, 53, 0.45)',
        'gold-glow': '0 0 25px -5px rgba(163, 230, 53, 0.45)'
      }
    },
  },
  plugins: [],
}
