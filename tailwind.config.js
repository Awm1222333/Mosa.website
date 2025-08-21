module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./components/*.{html,js}",
    "./src/**/*.{html,js}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Knowledge and trust, Afghan sky inspiration
        primary: {
          DEFAULT: "#4A90E2", // blue-500
          50: "#EBF4FD", // blue-50
          100: "#D1E7FA", // blue-100
          200: "#A3CEF5", // blue-200
          300: "#75B5F0", // blue-300
          400: "#5CA2E6", // blue-400
          500: "#4A90E2", // blue-500
          600: "#3B73B5", // blue-600
          700: "#2C5688", // blue-700
          800: "#1D395B", // blue-800
          900: "#0E1C2E", // blue-900
        },
        // Secondary Colors - Growth and Islamic green heritage
        secondary: {
          DEFAULT: "#7ED321", // green-500
          50: "#F4FDE4", // green-50
          100: "#E8FBC8", // green-100
          200: "#D1F791", // green-200
          300: "#BAF35A", // green-300
          400: "#A3EF23", // green-400
          500: "#7ED321", // green-500
          600: "#65A91A", // green-600
          700: "#4C7F14", // green-700
          800: "#33550D", // green-800
          900: "#1A2B07", // green-900
        },
        // Accent Colors - Celebration and achievement moments
        accent: {
          DEFAULT: "#F5A623", // orange-500
          50: "#FEF7E6", // orange-50
          100: "#FDEFC8", // orange-100
          200: "#FBDF91", // orange-200
          300: "#F9CF5A", // orange-300
          400: "#F7BF23", // orange-400
          500: "#F5A623", // orange-500
          600: "#C4851C", // orange-600
          700: "#936415", // orange-700
          800: "#62420E", // orange-800
          900: "#312107", // orange-900
        },
        // Background Colors
        background: "#FFFFFF", // white
        surface: "#F8FAFB", // gray-50
        // Text Colors
        text: {
          primary: "#2C3E50", // slate-700
          secondary: "#7F8C8D", // gray-500
        },
        // Status Colors
        success: {
          DEFAULT: "#27AE60", // emerald-600
          50: "#ECFDF5", // emerald-50
          100: "#D1FAE5", // emerald-100
          500: "#27AE60", // emerald-600
        },
        warning: {
          DEFAULT: "#F39C12", // amber-500
          50: "#FFFBEB", // amber-50
          100: "#FEF3C7", // amber-100
          500: "#F39C12", // amber-500
        },
        error: {
          DEFAULT: "#E74C3C", // red-500
          50: "#FEF2F2", // red-50
          100: "#FEE2E2", // red-100
          500: "#E74C3C", // red-500
        },
        // Border Colors
        border: {
          DEFAULT: "#E1E8ED", // gray-200
          light: "#F1F5F9", // slate-100
        },
      },
      fontFamily: {
        // Headlines - Friendly authority
        poppins: ['Poppins', 'sans-serif'],
        // Body text - Exceptional readability
        inter: ['Inter', 'sans-serif'],
        // Default sans
        sans: ['Inter', 'sans-serif'],
        // Accents - Elegant sophistication
        playfair: ['Playfair Display', 'serif'],
      },
      fontSize: {
        // Custom font sizes for better hierarchy
        'hero': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'heading': ['2rem', { lineHeight: '1.3' }],
        'subheading': ['1.5rem', { lineHeight: '1.4' }],
        'body-lg': ['1.125rem', { lineHeight: '1.6' }],
        'body': ['1rem', { lineHeight: '1.6' }],
        'body-sm': ['0.875rem', { lineHeight: '1.5' }],
        'caption': ['0.75rem', { lineHeight: '1.4' }],
      },
      spacing: {
        // Custom spacing for consistent layouts
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        // Custom border radius values
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        // Custom shadows matching design system
        'primary': '0 4px 20px rgba(74, 144, 226, 0.15)',
        'soft': '0 2px 10px rgba(0, 0, 0, 0.05)',
        'medium': '0 4px 15px rgba(0, 0, 0, 0.1)',
        'cultural': '0 8px 30px rgba(74, 144, 226, 0.12)',
      },
      animation: {
        // Custom animations
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      transitionDuration: {
        // Custom transition durations
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        // Custom easing functions
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      backdropBlur: {
        xs: '2px',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [
    // Add any additional plugins here
    function({ addUtilities }) {
      const newUtilities = {
        '.text-balance': {
          'text-wrap': 'balance',
        },
        '.transform-3d': {
          'transform-style': 'preserve-3d',
        },
        '.backface-hidden': {
          'backface-visibility': 'hidden',
        },
        '.perspective-1000': {
          'perspective': '1000px',
        },
        '.border-cultural': {
          'border-width': '2px',
          'border-style': 'solid',
        },
      }
      addUtilities(newUtilities)
    }
  ],
}