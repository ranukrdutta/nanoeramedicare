/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: { DEFAULT: '#0a1a3a', 900: '#06122b', 800: '#0d2347', 700: '#16305c' },
        sci: { DEFAULT: '#0e8a8f', dark: '#0a6a6e', light: '#5fc4c7' },
        emerald: { DEFAULT: '#10a874', dark: '#0b7f57' },
        ivory: '#faf8f2',
        silver: { DEFAULT: '#c5ccd6', dark: '#8d97a6' },
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
