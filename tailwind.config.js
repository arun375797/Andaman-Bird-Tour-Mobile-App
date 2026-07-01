/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0f2e1f',
          dark: '#0a1f14',
          light: '#2d6a4f',
          forest: '#004e3b',
        },
        accent: {
          DEFAULT: '#00bb7f',
          bright: '#00d294',
          teal: '#00d3bd',
          mint: '#00baa7',
        },
        surface: {
          DEFAULT: '#ffffff',
          muted: '#f0faf3',
          sky: '#dff4f8',
          mint: '#d8f3dc',
        },
        ink: {
          DEFAULT: '#0f172b',
          muted: '#64748b',
          subtle: '#94a3b8',
        },
      },
      fontFamily: {
        sans: ['Inter'],
        display: ['Poppins'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        card: '0 4px 24px rgba(15, 46, 31, 0.07)',
        elevated: '0 12px 40px rgba(15, 46, 31, 0.14)',
        glass: '0 8px 32px rgba(15, 46, 31, 0.06)',
        soft: '0 2px 12px rgba(15, 46, 31, 0.05)',
      },
    },
  },
  plugins: [],
};
