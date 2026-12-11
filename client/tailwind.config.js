/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      screens: {
        xs: '375px',
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        campus: {
          void: 'var(--bg-void)',
          navy: 'var(--bg-navy)',
          surface: 'var(--bg-surface)',
          blue: 'var(--accent-blue)',
          violet: 'var(--accent-violet)',
          cyan: 'var(--accent-cyan)',
          gold: 'var(--accent-gold)',
          emerald: 'var(--accent-emerald)',
        },
      },
      boxShadow: {
        'glow-blue': '0 0 28px rgba(59, 130, 246, 0.35)',
        'glow-cyan': '0 0 28px rgba(6, 182, 212, 0.35)',
        'glow-violet': '0 0 28px rgba(124, 58, 237, 0.35)',
        glass: '0 20px 50px rgba(2, 6, 23, 0.45)',
      },
      animation: {
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
