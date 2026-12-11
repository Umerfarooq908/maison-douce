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
        cream: { 50: '#FFFBF3', 100: '#F6EAD8', 200: '#EBD9BE', 300: '#DEC29E' },
        blush: { 50: '#FBF0E2', 100: '#F3DFC4', 200: '#E8C9A0', 300: '#D9A86C', 400: '#C68B4E', 500: '#A96F35', 600: '#8A5527', 700: '#6F421E' },
        taupe: { 50: '#FAF3EA', 100: '#F0E2D0', 200: '#DEC7AC', 300: '#C4A37E', 400: '#9A7A58', 500: '#85664A', 600: '#6B4E35', 700: '#543B27', 800: '#402D1E', 900: '#2E2015' },
        plum: { 50: '#FAF3EA', 100: '#F0E2D0', 500: '#85664A', 700: '#543B27', 900: '#2E2015' },
        gold: { 50: '#FBF6EC', 100: '#F4E8D2', 200: '#E7D3AC', 300: '#D8B98A', 400: '#C2A06B', 500: '#A9874F', 600: '#8C6D3C', 700: '#70552E' },
        sage: { 50: '#F4F7F1', 100: '#E7EEE2', 200: '#CEDDC6', 300: '#A9C29C', 400: '#87A67B', 500: '#6E8B67', 600: '#5C7A56', 700: '#4A6346' },
      },
      boxShadow: {
        luxe: '0 24px 50px -18px rgba(64,45,30,.35)',
        card: '0 14px 34px -14px rgba(84,59,39,.28)',
      },
      letterSpacing: { widest2: '0.22em' },
      keyframes: { 'fade-up': { '0%': { opacity: '0', transform: 'translateY(14px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } } },
      animation: { 'fade-up': 'fade-up .7s ease-out both' },
    },
  },
  plugins: [],
};
