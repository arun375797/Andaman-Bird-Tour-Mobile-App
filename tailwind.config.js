/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1A3C40',
          dark: '#0F2829',
          light: '#2D6A6F',
          ocean: '#3D7A8C',
        },
        accent: {
          DEFAULT: '#E07A5F',
          bright: '#F4A261',
          teal: '#3D9DA6',
          sage: '#5BAF9A',
        },
        surface: {
          DEFAULT: '#ffffff',
          muted: '#F7F4EF',
          sky: '#E8F4F8',
          sand: '#F0E8DC',
        },
        ink: {
          DEFAULT: '#1A2B32',
          muted: '#5C6B73',
          subtle: '#8A9BA8',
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
        card: '0 4px 24px rgba(26, 60, 64, 0.08)',
        elevated: '0 12px 40px rgba(26, 60, 64, 0.14)',
        glass: '0 8px 32px rgba(26, 60, 64, 0.06)',
        soft: '0 2px 12px rgba(26, 60, 64, 0.06)',
      },
    },
  },
  plugins: [],
};
