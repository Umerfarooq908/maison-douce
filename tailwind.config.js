/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FAF6EF',
          200: '#F3ECE0',
        },
        blush: {
          50: '#FBF1EF',
          100: '#F6E3E0',
          200: '#EBCBC7',
          300: '#DCA8A3',
          400: '#C4837E',
          500: '#A96661',
          600: '#8A4F4B',
        },
        taupe: {
          100: '#EFE9E1',
          200: '#DED3C4',
          300: '#C6B49E',
          400: '#A68D71',
          500: '#8A7052',
          600: '#6E573F',
          700: '#54432F',
          900: '#3A2E22',
        },
        gold: {
          400: '#D4B36A',
          500: '#C09A4F',
        },
      },
      letterSpacing: {
        widest2: '0.25em',
      },
    },
  },
  plugins: [],
};
