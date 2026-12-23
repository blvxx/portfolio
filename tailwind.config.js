/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F3F1FD',
          100: '#E9E5FB',
          200: '#D5CCF7',
          300: '#B7A6F0',
          400: '#9778E6',
          500: '#7C55DB',
          600: '#6B3FC8',
          700: '#5931A8',
          800: '#472683',
          900: '#331A61',
          950: '#20103F',
        },
        ink: {
          DEFAULT: '#232028',
          soft: '#5A5563',
          mute: '#8B8595',
        },
        paper: {
          DEFAULT: '#FAFAF7',
          alt: '#F1EFEA',
        },
        night: {
          DEFAULT: '#17141E',
          soft: '#201C2A',
          line: '#2E2839',
        },
      },
      fontFamily: {
        display: ['"Segoe UI Variable Display"', '"Segoe UI"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['"Segoe UI"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"Cascadia Code"', '"JetBrains Mono"', 'Consolas', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.03em',
      },
    },
  },
  plugins: [],
};
