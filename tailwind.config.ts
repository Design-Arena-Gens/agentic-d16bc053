import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './src/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-poppins)', 'var(--font-inter)', 'sans-serif']
      },
      colors: {
        brand: {
          DEFAULT: '#5B6BFF',
          light: '#8C9DFF',
          dark: '#2E3ACC'
        },
        accent: {
          DEFAULT: '#A855F7',
          light: '#C084FC',
          dark: '#7C3AED'
        }
      },
      backgroundImage: {
        gradient: 'linear-gradient(135deg, #5B6BFF 0%, #A855F7 100%)'
      }
    }
  },
  plugins: []
};

export default config;
