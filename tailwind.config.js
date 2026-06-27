/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#EBF2F9',
          100: '#D4E1F0',
          200: '#A8BCE0',
          300: '#7B92CC',
          400: '#5570B8',
          500: '#3B5294',
          600: '#2E406E',
          700: '#243358',
          800: '#1a2744',
          900: '#0D1B3E',
        },
        accent: {
          50:  '#FFFBF0',
          100: '#FEF3DC',
          400: '#F7BA52',
          500: '#F5A623',
          600: '#D4900F',
          700: '#B8780A',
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
