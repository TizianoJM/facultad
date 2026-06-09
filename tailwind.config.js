/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        header: '#1B3A4B',
        'header-light': '#234D63',
      }
    }
  },
  plugins: []
}
