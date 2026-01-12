/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(43, 74%, 49%)',
          light: 'hsl(43, 74%, 65%)',
          dark: 'hsl(43, 74%, 35%)',
        },
        charcoal: {
          DEFAULT: 'hsl(0, 0%, 10%)',
          light: 'hsl(0, 0%, 15%)',
        },
        cream: 'hsl(45, 20%, 95%)',
      },
      fontFamily: {
        heading: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['Inter', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-gold': 'linear-gradient(135deg, hsl(43, 74%, 49%), hsl(43, 74%, 35%))',
      },
    },
  },
  plugins: [],
}
