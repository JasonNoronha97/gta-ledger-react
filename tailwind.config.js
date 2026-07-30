/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0e14',
        panel: '#121924',
        panel2: '#0e141d',
        line: '#212c3a',
        ink: '#e9eef3',
        muted: '#6f8091',
        pink: '#ff2e63',
        cyan: '#18e0ff',
        ready: '#3dffa0',
        warn: '#ffb020',
        idle: '#3a4756',
      },
      fontFamily: {
        mono: ['ui-monospace', 'SFMono-Regular', '"SF Mono"', 'Menlo', 'Consolas', 'monospace'],
      },
      keyframes: {
        heroGlow: {
          '0%, 100%': { boxShadow: '0 0 0px rgba(61,255,160,0)' },
          '50%': { boxShadow: '0 0 34px rgba(61,255,160,.45)' },
        },
        dotPulse: {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: 0.35, transform: 'scale(.7)' },
        },
      },
      animation: {
        heroGlow: 'heroGlow 1s ease-in-out infinite',
        dotPulse: 'dotPulse 1.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
