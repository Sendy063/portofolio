/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#52542F',
        secondary: '#CDD8B8',
      },
    },
  },
  plugins: [],
}
