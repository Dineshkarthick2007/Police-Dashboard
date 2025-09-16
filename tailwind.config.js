/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'police-blue': '#1e40af',
        'police-dark': '#0f172a',
        'police-light': '#3b82f6',
        'alert-red': '#dc2626',
        'resolved-green': '#16a34a',
        'sidebar-bg': '#1e293b',
        'sidebar-hover': '#334155'
      }
    },
  },
  plugins: [],
}