/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F1EDFF',
          100: '#E4DCFF',
          200: '#CEC0FF',
          300: '#B9A2FF',
          400: '#A78BFA',
          500: '#9B7BFF',
          600: '#8461F2',
          700: '#6D4DDA',
          800: '#4F39A8',
          900: '#31245E',
          950: '#090B12',
        },
        ink: {
          DEFAULT: '#171B24',
          soft: '#59616F',
          mute: '#7D8794',
        },
        paper: {
          DEFAULT: '#F3F1EB',
          alt: '#E9E6DE',
        },
        night: {
          DEFAULT: '#090B12',
          soft: '#151A26',
          line: '#283143',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'Segoe UI Variable Display', 'Segoe UI', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['DM Sans', 'Segoe UI', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'Cascadia Code', 'Consolas', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.03em',
      },
    },
  },
  plugins: [],
};
