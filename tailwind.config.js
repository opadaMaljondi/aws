/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#8B7FFF',
          DEFAULT: '#6C63FF',
          dark: '#5A52D5',
        },
        secondary: {
          light: '#5FD9D0',
          DEFAULT: '#4ECDC4',
          dark: '#3EB8AF',
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #4ECDC4 0%, #556270 100%)',
        'gradient-purple-blue': 'linear-gradient(135deg, #667eea 0%, #4ECDC4 100%)',
        'gradient-dark': 'linear-gradient(135deg, #0A0E27 0%, #1a1f3a 100%)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(108, 99, 255, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(108, 99, 255, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}

