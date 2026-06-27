/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  '#FBF7EF',
          100: '#F5EDD8',
          300: '#E2CF9A',
          400: '#D4B96A',
          500: '#C9A84C',
          700: '#A8841F',
          900: '#7A5C1E',
        },
        dark: {
          50:  '#2A2A2A',
          100: '#1F1F1F',
          200: '#1A1A1A',
          300: '#141414',
          400: '#111111',
          500: '#0D0D0D',
          600: '#0A0A0A',
        },
      },
      fontFamily: {
        sans: ['Pretendard Variable', 'Noto Sans KR', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
