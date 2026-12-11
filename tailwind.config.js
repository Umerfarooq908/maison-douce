/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: { 50: '#FFF9F1', 100: '#FDF0E4', 200: '#F6DEC9' },
        blush: { 50: '#FDEEF3', 100: '#FADCE7', 200: '#F4B8CC', 300: '#E88CA9', 400: '#D95D87', 500: '#C13A68', 600: '#A02A55' },
        taupe: { 50: '#FBF0F3', 100: '#F3DCE3', 200: '#E3B7C6', 300: '#C98AA3', 400: '#A85D7E', 500: '#8A3B5E', 600: '#73294E', 700: '#5E1E3E', 800: '#4A1530', 900: '#360E24' },
        plum: { 50: '#FBF0F3', 100: '#F3DCE3', 500: '#8A3B5E', 700: '#5E1E3E', 900: '#360E24' },
        gold: { 300: '#E8C98A', 400: '#D9AE5F', 500: '#C2913F', 600: '#A8782C' },
      },
      boxShadow: {
        luxe: '0 24px 50px -18px rgba(54,14,36,.35)',
        card: '0 14px 34px -14px rgba(94,30,62,.28)',
      },
      letterSpacing: { widest2: '0.22em' },
      keyframes: { 'fade-up': { '0%': { opacity: '0', transform: 'translateY(14px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } } },
      animation: { 'fade-up': 'fade-up .7s ease-out both' },
    },
  },
  plugins: [],
};
