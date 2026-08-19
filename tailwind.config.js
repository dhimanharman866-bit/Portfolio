/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: '#0A0E17',
        surface: '#0F1420',
        'surface-2': '#141926',
        border: '#1E2435',
        'border-muted': '#161B2B',
        ember: {
          DEFAULT: '#FF7A45',
          dim: '#E05E2A',
          glow: 'rgba(255, 122, 69, 0.12)',
        },
        violet: {
          accent: '#8B7FFF',
          glow: 'rgba(139, 127, 255, 0.15)',
        },
        text: {
          primary: '#F2EFE9',
          body: '#C8CDD8',
          muted: '#8B92A8',
          faint: '#4A5168',
        },
      },
      fontFamily: {
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'blink': 'blink 1s step-end infinite',
        'node-pulse': 'node-pulse 2.5s ease-in-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
        'node-pulse': {
          '0%, 100%': { opacity: '0.7' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
