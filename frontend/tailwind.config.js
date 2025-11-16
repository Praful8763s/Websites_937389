/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brandBlue1: '#97DFFC',
        brandBlue2: '#8EB5F0',
        brandBlue3: '#8AA0EA',
        brandBlue4: '#8895E7',
        brandBlue5: '#858AE3',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0, 0, 0, 0.08)',
        hover: '0 20px 40px rgba(0, 0, 0, 0.12)',
      },
    },
  },
  plugins: [],
}
