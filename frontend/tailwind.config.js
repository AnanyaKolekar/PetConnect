/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0ea5e9',
        secondary: '#0f172a',
        skysoft: '#e0f4ff',
        skybright: '#87CEEB',
        skydark: '#00BFFF',
      },
      boxShadow: {
        soft: '0 18px 45px -25px rgba(14, 165, 233, 0.6)',
        glow: '0 10px 30px -12px rgba(0, 191, 255, 0.6)',
      },
      borderRadius: {
        xl: '1.25rem',
      },
    },
  },
  plugins: [],
};

