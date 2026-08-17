/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rojo: '#D85A30',
        'rojo-dark': '#993C1D',
        'rojo-light': '#FAECE7',
        'rojo-mid': '#F0997B',
        amarillo: '#EF9F27',
        'amarillo-light': '#FAEEDA',
        verde: '#1D9E75',
        'verde-light': '#E1F5EE',
        texto: '#1a1a1a',
        'texto-muted': '#5F5E5A',
        bg: '#FDFAF7',
        'bg-card': '#ffffff',
        borde: 'rgba(0,0,0,0.09)',
      },
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}