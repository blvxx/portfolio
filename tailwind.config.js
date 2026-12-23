/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F4F0FF',
          100: '#E8E0FF',
          200: '#D2C4FF',
          300: '#BDA8FF',
          400: '#A78BFA',
          500: '#8D6CF0',
          600: '#7653E8',
          700: '#5E3BCD',
          800: '#49309E',
          900: '#30205F',
          950: '#101116',
        },
        ink: {
          DEFAULT: '#181820',
          soft: '#565B68',
          mute: '#858A96',
        },
        paper: {
          DEFAULT: '#F5F4F0',
          alt: '#ECE9E2',
        },
        night: {
          DEFAULT: '#101116',
          soft: '#1C202B',
          line: '#303648',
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
