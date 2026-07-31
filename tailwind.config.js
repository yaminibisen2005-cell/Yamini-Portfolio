/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          dark: 'var(--color-bg)',
          card: 'var(--color-card)',
          lighter: 'var(--color-bg-lighter)',
        },
        accent: {
          primary: 'var(--color-accent-primary)',
          secondary: 'var(--color-accent-secondary)',
          tertiary: 'var(--color-accent-secondary)',
        },
        text: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          muted: 'var(--color-text-muted)',
        },
      },
      borderColor: {
        divider: 'var(--color-border)',
      },
      fontFamily: {
        space: ['Inter', 'sans-serif'], 
        orbitron: ['Satoshi', 'sans-serif'], 
        poppins: ['Inter', 'sans-serif'], 
        mono: ['JetBrains Mono', 'monospace'], 
        accent: ['"Playfair Display"', 'serif'],
        allura: ["'Allura'", "'Dancing Script'", "'Great Vibes'", "'Pacifico'", "'Brush Script MT'", 'cursive'],
      },
      animation: {
        'glow': 'glow 3s ease-in-out infinite alternate',
        'float': 'float 4s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 2px rgba(52, 211, 153, 0.05)' },
          '100%': { boxShadow: '0 0 10px rgba(52, 211, 153, 0.10)' },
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
