/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: { 
          DEFAULT: '#0b0f14', 
          light: '#fafafa' 
        },
        primary: { 
          DEFAULT: '#06b6d4' 
        },
        accent: '#8b5cf6',
        muted: '#9aa4b2',
        glass: 'rgba(255,255,255,0.06)'
      },
      borderRadius: {
        sm: '8px',
        base: '14px',
        lg: '24px',
        xl: '32px'
      },
      boxShadow: {
        soft: '0 6px 24px rgba(2,6,23,0.6)',
        float: '0 8px 30px rgba(0,0,0,0.6)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        condensed: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontWeight: {
        'heavy': '900',
      },
      letterSpacing: {
        'tight': '-0.02em',
      },
      animation: {
        'fade-in': 'fadeIn 0.36s ease-out',
        'slide-up': 'slideUp 0.24s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
