/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#172C87',
          100: '#121F7A',
          200: '#1C328D',
          300: '#4259B6',
        },
        navy: {
          400: '#B4C6EB',
          500: '#CDD9F2',
          600: '#E7EDFA',
          700: '#F3F7FF',
          800: '#FFFFFF',
        },
        macaron: {
          blue:   '#A8C5DA',
          mint:   '#B5D5C5',
          pink:   '#F2C6C2',
          yellow: '#F5E6C8',
          purple: '#C9C0D3',
          olive:  '#C8D5B9',
          peach:  '#F0D5C0',
          sky:    '#B8D8E8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

