/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'agri-green': '#1a5f3f',
        'agri-green-light': '#2d7a5a',
        'agri-orange': '#ff8c42',
        'agri-orange-light': '#ffa366',
        'alert-red': '#E74C3C',
        'success-green': '#2ECC71',
        'ai-blue': '#e3f2fd',
      },
    },
  },
  plugins: [],
}

