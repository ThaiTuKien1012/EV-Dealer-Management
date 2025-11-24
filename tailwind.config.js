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
        primary: {
          DEFAULT: '#00A0E9',
          50: '#E3F2FD',
          100: '#BBDEFB',
          200: '#90CAF9',
          300: '#64B5F6',
          400: '#42A5F5',
          500: '#00A0E9',
          600: '#0066CC',
          700: '#0052A3',
          800: '#003D7A',
          900: '#002952',
        },
        secondary: {
          DEFAULT: '#FF6B35',
          50: '#FFF3E0',
          100: '#FFE0B2',
          200: '#FFCC80',
          300: '#FFB74D',
          400: '#FFA726',
          500: '#FF6B35',
          600: '#FB8C00',
          700: '#F57C00',
          800: '#EF6C00',
          900: '#E65100',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          alt: '#F8F9FA',
          dark: '#0f1419',
        },
        accent: {
          DEFAULT: '#00A0E9',
        },
        text: {
          primary: '#1a1a1a',
          secondary: '#666666',
          tertiary: '#999999',
          dark: '#ffffff',
        },
        border: {
          DEFAULT: '#E0E0E0',
          dark: '#221f1f',
        },
        success: {
          DEFAULT: '#43A047',
          light: '#E8F5E9',
        },
        error: {
          DEFAULT: '#E53935',
          light: '#FFEBEE',
        },
        warning: {
          DEFAULT: '#FB8C00',
          light: '#FFF3E0',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', 'sans-serif'],
      },
      spacing: {
        '1': '0.25rem',
        '2': '0.5rem',
        '4': '1rem',
        '6': '1.5rem',
        '8': '2rem',
        '12': '3rem',
        '16': '4rem',
      },
      boxShadow: {
        'sm': '0 1px 2px rgba(0, 0, 0, 0.05)',
        'md': '0 4px 6px rgba(0, 0, 0, 0.08)',
        'lg': '0 10px 15px rgba(0, 0, 0, 0.1)',
        'xl': '0 20px 25px rgba(0, 0, 0, 0.12)',
        'form': '0 10px 40px rgba(0, 0, 0, 0.08)',
        'button': '0 8px 24px rgba(0, 160, 233, 0.2)',
        'focus': '0 0 0 3px rgba(0, 160, 233, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'fade-out': 'fadeOut 0.3s ease-in-out',
        'slide-in-top': 'slideInFromTop 0.3s ease-out',
        'slide-in-bottom': 'slideInFromBottom 0.3s ease-out',
        'slide-in-left': 'slideInFromLeft 0.3s ease-out',
        'slide-in-right': 'slideInFromRight 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'scale-out': 'scaleOut 0.2s ease-out',
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce': 'bounce 1s infinite',
        'shake': 'shake 0.5s ease-in-out',
      },
    },
  },
  plugins: [],
}

