/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        amarillo: { DEFAULT: '#FFD100', oscuro: '#E6B800', claro: '#FFF4B8' },
        tinta: { DEFAULT: '#141414', suave: '#2A2A2A' },
        violeta: { DEFAULT: '#6A2C8E', oscuro: '#4F1F6C', claro: '#F4ECF8' },
      },
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
