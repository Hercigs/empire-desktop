/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-blue': '#0A0F1F',
        'navy': '#141B2B',
        'neon-cyan': '#00F5FF',
        'neon-pink': '#FF3E9D',
        'neon-purple': '#A742FF',
        border: '#1E2A3A',
        input: '#1E2A3A',
        ring: '#00F5FF',
        background: '#0A0F1F',
        foreground: '#ffffff',
        card: '#141B2B',
        'card-foreground': '#ffffff',
      },
    },
  },
  plugins: [],
}