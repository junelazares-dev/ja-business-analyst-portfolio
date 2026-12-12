/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#2563eb',
          bright: '#3b82f6',
          deep: '#1d4ed8',
        },
        ink: '#0a0a0c',
        coal: '#111114',
        mist: '#f6f6f7',
      },
      fontFamily: {
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest2: '-0.045em',
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,16,20,0.04), 0 12px 32px -12px rgba(16,16,20,0.12)',
        carddark: '0 1px 0 rgba(255,255,255,0.05) inset, 0 24px 48px -24px rgba(0,0,0,0.6)',
        pop: '0 24px 64px -16px rgba(37,99,235,0.35)',
      },
    },
  },
  plugins: [],
};
