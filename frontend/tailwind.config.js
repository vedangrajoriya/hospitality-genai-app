/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#af25f4",
        "background-light": "#f7f5f8",
        "background-dark": "#0a050d",
        "accent-neon": "#d400ff",
        brand: {
          50: '#f4f6f8',
          100: '#e4ebf1',
          200: '#cad6e2',
          300: '#a3bccc',
          400: '#7599b1',
          500: '#537d99',
          600: '#41637d',
          700: '#355067',
          800: '#2f4356',
          900: '#2a3a49',
          950: '#1a2530',
        },
      },
      fontFamily: {
        "display": ["Space Grotesk", "sans-serif"],
        "sans": ["Space Grotesk", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
