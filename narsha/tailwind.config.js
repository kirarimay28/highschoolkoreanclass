/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 50: '#eef4ff', 100: '#dbe7ff', 500: '#4f6bed', 600: '#3b55d9', 700: '#2f44b0' },
      },
    },
  },
  plugins: [],
};
