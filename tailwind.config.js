/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#FAF6F0',
          200: '#F4ECE1',
          300: '#E8DCC4',
          400: '#DACBAA',
        },
        lavender: {
          50: '#FAF8FC',
          100: '#F3EEF9',
          200: '#E8DFF5',
          300: '#D6C7EC',
          400: '#B8A4C9',
          500: '#9E84B5',
          600: '#81659B',
          700: '#644A7E',
          800: '#49325F',
          900: '#2E1C3F',
        },
        vintage: {
          charcoal: '#2A2A2A',
          sage: '#B5C4B1',
          terracotta: '#D4A373',
          rose: '#E8AEB7',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'sketch': '3px 3px 0px 0px #2A2A2A',
        'sketch-hover': '6px 6px 0px 0px #2A2A2A',
        'sketch-lavender': '3px 3px 0px 0px #B8A4C9',
        'sketch-lavender-hover': '6px 6px 0px 0px #B8A4C9',
      }
    },
  },
  plugins: [],
}
