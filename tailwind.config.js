/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#B8A9F7',
          soft: '#E8E3FF',
        },
        accent: '#FF5C8A',
        neutral: {
          50: '#FAFAF9',
          100: '#F6F5F3',
          200: '#EDEBE8',
          900: '#1A1A1A',
        },
      },
      boxShadow: {
        soft: '0 24px 72px rgba(26, 26, 26, 0.08)',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
        display: ['Syne', 'Outfit', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
