/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        yellow: { 200: '#f9f871' },
        pink: { 400: '#ffb6b9' },
        blue: { 400: '#9ad0f5' },
      },
      borderWidth: { 4: '4px' },
      boxShadow: { 'lg': '8px 8px 0px #000' },
      borderRadius: { '2xl': '1rem' },
    },
  },
  plugins: [],
}

