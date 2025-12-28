/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Robinhood-inspired color scheme (green accent)
        'rh-green': '#00C805',
        'rh-dark': '#000000',
        'rh-gray': '#F5F5F5',
        'rh-dark-gray': '#2E2E2E',
        'rh-light-gray': '#E5E5E5',
      },
    },
  },
  plugins: [],
}
