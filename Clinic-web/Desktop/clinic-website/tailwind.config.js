/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0F6E6A',
          50: '#E8F3F1',
          100: '#CFE6E2',
          200: '#9FCDC6',
          400: '#3D9590',
          600: '#0F6E6A',
          700: '#0B5450',
          900: '#0B1F1D',
        },
        accent: {
          DEFAULT: '#F2784B',
          600: '#E0612F',
        },
        ink: '#1A2E2C',
        muted: '#5B6B69',
        surface: {
          dark: '#123532',
          darker: '#0B1F1D',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      keyframes: {
        pulseLine: {
          '0%, 100%': { strokeDashoffset: '0' },
          '50%': { strokeDashoffset: '40' },
        },
      },
      animation: {
        pulseLine: 'pulseLine 3s linear infinite',
      },
    },
  },
  plugins: [],
}
