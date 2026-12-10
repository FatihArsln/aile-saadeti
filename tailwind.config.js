/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        islamic: {
          primary: '#2D5F5D',
          secondary: '#4A7C79',
          accent: '#8FB8A9',
          gold: '#D4AF37',
          light: '#E8F4F1',
        },
      },
    },
  },
  plugins: [],
}
