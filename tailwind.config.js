/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'qc-blue': '#00E0FF',
        'qc-green': '#00FF8A',
        'qc-purple': '#8A00FF',
        'qc-cyan': '#47E7FF',
        'qc-dark': {
          900: '#000D1F',
          800: '#001A3C',
          700: '#002855',
          600: '#00366E',
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out 2s infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { 
            boxShadow: '0 0 10px 2px rgba(0, 224, 255, 0.2)',
            transform: 'scale(1)',
          },
          '50%': { 
            boxShadow: '0 0 20px 5px rgba(0, 224, 255, 0.4)',
            transform: 'scale(1.03)',
          },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': 'linear-gradient(to bottom, rgba(0, 15, 40, 0.9), rgba(0, 10, 30, 0.95)), url("/src/assets/grid-pattern.png")',
      }
    },
  },
  plugins: [],
};