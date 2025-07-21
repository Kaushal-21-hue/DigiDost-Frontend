// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Define your custom colors here
        'primary': {
          50: 'var(--color-primary-50)',
          100: 'var(--color-primary-100)',
          200: 'var(--color-primary-200)',
          300: 'var(--color-primary-300)',
          400: 'var(--color-primary-400)',
          500: 'var(--color-primary-500)',
          600: 'var(--color-primary-600)',
          700: 'var(--color-primary-700)',
          800: 'var(--color-primary-800)',
          900: 'var(--color-primary-900)',
        },
        'accent-blue': {
          50: 'var(--color-accent-blue-50)',
          100: 'var(--color-accent-blue-100)',
          200: 'var(--color-accent-blue-200)',
          300: 'var(--color-accent-blue-300)',
          400: 'var(--color-accent-blue-400)',
          500: 'var(--color-accent-blue-500)',
          600: 'var(--color-accent-blue-600)',
          700: 'var(--color-accent-blue-700)',
          800: 'var(--color-accent-blue-800)',
          900: 'var(--color-accent-blue-900)',
        },
        'accent-green': {
          50: 'var(--color-accent-green-50)',
          100: 'var(--color-accent-green-100)',
          200: 'var(--color-accent-green-200)',
          300: 'var(--color-accent-green-300)',
          400: 'var(--color-accent-green-400)',
          500: 'var(--color-accent-green-500)',
          600: 'var(--color-accent-green-600)',
          700: 'var(--color-accent-green-700)',
          800: 'var(--color-accent-green-800)',
          900: 'var(--color-accent-green-900)',
        },
        'accent-red': {
          50: 'var(--color-accent-red-50)',
          100: 'var(--color-accent-red-100)',
          200: 'var(--color-accent-red-200)',
          300: 'var(--color-accent-red-300)',
          400: 'var(--color-accent-red-400)',
          500: 'var(--color-accent-red-500)',
          600: 'var(--color-accent-red-600)',
          700: 'var(--color-accent-red-700)',
          800: 'var(--color-accent-red-800)',
          900: 'var(--color-accent-red-900)',
        },
        'text-dark': 'var(--color-text-dark)',
        'text-medium': 'var(--color-text-medium)',
        'text-light': 'var(--color-text-light)',
        'border-light': 'var(--color-border-light)',
        'background-light': 'var(--color-background-light)',
        'background-offwhite': 'var(--color-background-offwhite)',
      },
      keyframes: {
        'fade-in-up': {
          'from': { opacity: '0', transform: 'translateY(40px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-once': {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.1)', opacity: '0.7' },
        },
        'fade-in': {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
        'pulse-once': 'pulse-once 1s ease-in-out',
        'fade-in-section': 'fade-in 0.8s ease-out forwards',
      },
    },
  },
  plugins: [],
}