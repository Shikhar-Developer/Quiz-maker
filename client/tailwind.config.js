/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3f6fdb',
        primaryDark: '#3259b8',
        danger: '#e05252',
        dangerDark: '#c94444',
        success: '#4caf7d',
        successDark: '#3d9367',
      },
    },
  },
  plugins: [],
};