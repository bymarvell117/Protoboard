/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        ui: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        board: {
          bg: '#1a2a1a',
          hole: '#0d1a0d',
          rim: '#2d4a2d',
        },
        surface: {
          primary: '#0f0f12',
          elevated: '#1a1a22',
          card: '#242430',
        },
        accent: {
          green: '#00d084',
          yellow: '#ffc940',
          red: '#ff4444',
          blue: '#4488ff',
        },
      },
    },
  },
  plugins: [],
}
