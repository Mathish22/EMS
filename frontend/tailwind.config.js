/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // <- this line is important
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
