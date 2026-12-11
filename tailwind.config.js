/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        yolk: {
          50: '#FDFCF7',
          100: '#FAF4E1',
          200: '#F7E7BE',
          300: '#F3D48B',
          400: '#F5C542', // Primary brand egg yellow
          500: '#E2AF24',
          600: '#BD8A11',
          700: '#93660E',
          800: '#754D12',
          900: '#5F3D12',
        },
        cream: {
          50: '#FCFBF9',
          100: '#FAF9F6', // Brand background
          200: '#F4F1EA',
          300: '#EAE6DC',
          400: '#DDD7C7',
          500: '#CBC2AD',
        },
        charcoal: {
          DEFAULT: '#1E242B', // Primary brand dark
          950: '#12161B',
          900: '#181E24',
          800: '#1E242B',
          700: '#2E3640',
          600: '#4A5563',
          500: '#6B7280', // Brand secondary
          400: '#9CA3AF',
          300: '#D1D5DB',
          200: '#E5E7EB',
          100: '#F3F4F6',
        },
        forest: {
          50: '#F0F7F4',
          100: '#DAEBE3',
          600: '#245943',
          700: '#1D4736',
          800: '#16382B',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        arabic: ['"Tajawal"', '"Noto Sans Arabic"', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.2em',
        luxury: '0.25em',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(32, 32, 32, 0.05)',
        'lift': '0 12px 32px -4px rgba(32, 32, 32, 0.08)',
        'gold-glow': '0 0 25px rgba(245, 197, 66, 0.25)',
      },
      transitionTimingFunction: {
        'editorial': 'cubic-bezier(0.16, 1, 0.3, 1)',
      }
    },
  },
  plugins: [],
}
