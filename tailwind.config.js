/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        surface: 'hsl(240, 10%, 8%)',
        text: 'hsl(220, 10%, 90%)',
        'text-secondary': 'hsl(220, 5%, 60%)',
        primary: 'hsl(142, 76%, 36%)',
        accent: 'hsl(142, 76%, 50%)',
        success: 'hsl(142, 76%, 36%)',
        warning: 'hsl(45, 95%, 55%)',
        error: 'hsl(0, 80%, 65%)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
        '2xl': '48px',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'full': '9999px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(142, 76%, 36%, 0.12)',
        'button': '0 4px 12px hsla(142, 76%, 36%, 0.2)',
        'glow': '0 0 20px hsla(142, 76%, 50%, 0.4)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px hsla(142, 76%, 50%, 0.2)' },
          '100%': { boxShadow: '0 0 20px hsla(142, 76%, 50%, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}