/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f7f9fb',
          100: '#f2f2f2',
          500: '#1c1c1c',
          600: '#9777c0',
          700: '#9f62ed',
        },
        secondary: {
          100: '#e8e8e8',
          200: '#d1d1d1',
        }
      },
      fontFamily: {
        'instrument': ['Instrument Sans', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'xl': '15px',
        '2xl': '20px',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.1)',
      }
    },
  },
  plugins: [],
}
