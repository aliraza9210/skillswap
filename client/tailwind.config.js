/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef6f4', 100: '#d7eae5', 200: '#b3d5cc', 300: '#86b8ab',
          400: '#579485', 500: '#387668', 600: '#275e52', 700: '#1f4c43',
          800: '#1a3d37', 900: '#16322e', 950: '#0b1f1c',
        },
        accent: {
          50: '#fdf6e9', 100: '#f9e8c8', 200: '#f2d190', 300: '#eab45a',
          400: '#e19a33', 500: '#c97e1d', 600: '#a86416', 700: '#874c15',
          800: '#6f3d17', 900: '#5c3316',
        },
        teal: {
          50: '#f0fdfa',
          500: '#14b8a6',
          600: '#0d9488',
        },
        slate: {
          850: '#151f32',
          950: '#0b0f19',
        },
      },
      fontFamily: {
        sans: ['"Public Sans"', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-up': 'slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(12px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
