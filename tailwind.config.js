/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Rocketseat-inspired Dark Palette (replaced Purple with Orange)
        background: '#121214',
        surface: '#202024',
        'surface-hover': '#29292E',
        
        // Renamed to avoid conflicts/confusion
        content: '#E1E1E6',        // Was 'text'
        muted: '#A8A8B3',          // Was 'text-secondary'
        
        primary: '#F97316', // Orange
        'primary-dark': '#C2410C',
        secondary: '#000000', // Deep Black
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #F97316 0deg, rgba(249, 115, 22, 0) 360deg)',
      },
    },
  },
  plugins: [],
}
