/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',

  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],

  theme: {
    extend: {
      colors: {
        background: '#0b1020',
        surface: '#121a2b',
        border: '#1d2942',
        accent: '#3b82f6',
        success: '#22c55e',
        warning: '#f59e0b',
        danger: '#ef4444',
      },

      boxShadow: {
        panel: '0 10px 30px rgba(0,0,0,0.25)',
      },

      animation: {
        pulseSoft: 'pulseSoft 2s ease-in-out infinite',
      },

      keyframes: {
        pulseSoft: {
          '0%, 100%': {
            opacity: 0.8,
          },
          '50%': {
            opacity: 1,
          },
        },
      },
    },
  },

  plugins: [],
}