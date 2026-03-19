/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#020617', // Very dark navy
        surface: 'rgba(255, 255, 255, 0.05)', // White/5 for cards
        primary: '#00F5FF', // Neon cyan
        secondary: '#3B82F6', // Blue
      },
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        syne: ['Syne', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
