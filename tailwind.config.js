/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        moss: {
          DEFAULT: '#2E4036',
          50: '#F4F7F5',
          100: '#E4EBE6',
          200: '#CAD8CF',
          300: '#9FBAB0',
          400: '#648E7E',
          500: '#416656',
          600: '#2E4036',
          700: '#26362E',
          800: '#1F2C25',
          900: '#17221C',
          950: '#0C120F',
        },
        clay: {
          DEFAULT: '#CC5833',
          50: '#FCF5F2',
          100: '#F7E7E2',
          200: '#F0CEC4',
          300: '#E5AB9D',
          400: '#D87D65',
          500: '#CC5833',
          600: '#B64623',
          700: '#94361A',
          800: '#7B2E17',
          900: '#662816',
        },
        cream: {
          DEFAULT: '#F2F0E9',
          50: '#FCFBF8',
          100: '#F8F7F3',
          200: '#F2F0E9',
          300: '#E5E1D5',
          400: '#D2CCBB',
          500: '#BDB49F',
        },
        charcoal: {
          DEFAULT: '#1A1A1A',
          50: '#8A8A8A',
          100: '#757575',
          200: '#5C5C5C',
          300: '#454545',
          400: '#303030',
          500: '#242424',
          600: '#1E1E1E',
          700: '#1A1A1A',
          800: '#141414',
          900: '#0D0D0D',
          950: '#070707',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Outfit"', 'system-ui', 'sans-serif'],
        outfit: ['"Outfit"', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', '"Space Mono"', 'monospace'],
      },
      borderRadius: {
        '2rem': '2rem',
        '2.5rem': '2.5rem',
        '3rem': '3rem',
        '4rem': '4rem',
      },
      boxShadow: {
        'clinical': '0 20px 40px -15px rgba(26, 26, 26, 0.07), 0 0 0 1px rgba(46, 64, 54, 0.06)',
        'clinical-hover': '0 30px 60px -15px rgba(46, 64, 54, 0.15), 0 0 0 1px rgba(204, 88, 51, 0.2)',
        'floating': '0 24px 48px -12px rgba(26, 26, 26, 0.12), 0 0 0 1px rgba(255, 255, 255, 0.4)',
        'glow-clay': '0 0 30px rgba(204, 88, 51, 0.25)',
        'glow-moss': '0 0 40px rgba(46, 64, 54, 0.35)',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'editorial': 'cubic-bezier(0.16, 1, 0.3, 1)',
      }
    },
  },
  plugins: [],
}
