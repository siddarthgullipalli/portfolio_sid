/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cyan: {
          DEFAULT: '#00f5ff',
          dim: 'rgba(0,245,255,0.15)',
          glow: 'rgba(0,245,255,0.4)',
        },
        purple: {
          DEFAULT: '#b347ea',
          dim: 'rgba(179,71,234,0.15)',
        },
        green: {
          neon: '#00ff88',
          dim: 'rgba(0,255,136,0.15)',
        },
        bg: {
          DEFAULT: '#050810',
          2: '#080d1a',
          card: 'rgba(10,16,32,0.85)',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'blink': 'blink 1s step-end infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'orbit': 'orbit 8s linear infinite',
        'orbit-reverse': 'orbit 6s linear infinite reverse',
        'float': 'float 6s ease-in-out infinite',
        'glitch': 'glitch 4s infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        orbit: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glitch: {
          '0%, 90%, 100%': { opacity: '0', transform: 'none' },
          '92%': { opacity: '0.7', transform: 'translate(-4px, 2px)' },
          '94%': { opacity: '0', transform: 'translate(4px, -2px)' },
          '96%': { opacity: '0.5', transform: 'translate(-2px, 1px)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
