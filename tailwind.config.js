/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f2f9f4',
          100: '#dff1e4',
          500: '#2f9e44',
          600: '#268a3a',
          700: '#1f722f',
        },
      },
    },
  },
  plugins: [],
}
