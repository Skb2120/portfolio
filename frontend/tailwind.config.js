/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          deep: '#08090b',
          base: '#101115',
          elevated: '#191b20',
          glass: 'rgba(20, 22, 26, 0.68)',
          'glass-strong': 'rgba(15, 16, 19, 0.9)',
        },
        border: {
          subtle: 'rgba(255, 255, 255, 0.06)',
          accent: 'rgba(255, 73, 59, 0.4)',
          emerald: 'rgba(244, 189, 77, 0.3)',
        },
        text: {
          primary: '#f6f3ee',
          secondary: '#c5c0b8',
          muted: '#928c84',
          inverse: '#08090b',
        },
        neon: {
          cyan: '#f04a3c',
          'cyan-dim': '#c9362d',
          'cyan-bright': '#ff796d',
          emerald: '#e8ae45',
          'emerald-dim': '#bb822c',
          amber: '#f4bd4d',
          'amber-dim': '#d99c32',
          magenta: '#ff6659',
          red: '#ff493b',
        },
        // Legacy support
        primary: {
          DEFAULT: '#ff493b',
          dark: '#c9362d',
          light: '#ff796d'
        },
        secondary: {
          DEFAULT: '#f4bd4d',
          dark: '#bb822c',
          light: '#ffda80'
        },
        accent: {
          DEFAULT: '#f4bd4d',
          dark: '#d99c32',
          light: '#ffe09a'
        },
        dark: {
          DEFAULT: '#101115',
          lighter: '#191b20',
          card: '#1c1e23',
          glass: 'rgba(20, 22, 26, 0.82)'
        }
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Syne', 'Space Grotesk', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
        '4xl': '72px'
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 20s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'glow-pulse': 'glow-pulse 4s ease-in-out infinite',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'rotate-slow': 'rotate 20s linear infinite',
        'shimmer': 'shimmer 2s infinite',
        'scan': 'scan-line 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '33%': { transform: 'translateY(-20px) rotate(2deg)' },
          '66%': { transform: 'translateY(10px) rotate(-1deg)' }
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 229, 255, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(0, 229, 255, 0.6), 0 0 60px rgba(16, 185, 129, 0.3)' }
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.3', filter: 'blur(40px)' },
          '50%': { opacity: '0.6', filter: 'blur(60px)' }
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        },
        'scan-line': {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(100%)', opacity: '0' }
        }
      },
      boxShadow: {
        'glow-cyan': '0 0 20px rgba(0, 229, 255, 0.4), 0 0 40px rgba(0, 229, 255, 0.2), inset 0 0 20px rgba(0, 229, 255, 0.1)',
        'glow-emerald': '0 0 20px rgba(16, 185, 129, 0.4), 0 0 40px rgba(16, 185, 129, 0.2), inset 0 0 20px rgba(16, 185, 129, 0.1)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        'glass-strong': '0 12px 40px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
        'glass-hover': '0 20px 50px rgba(0, 0, 0, 0.6), 0 0 40px rgba(0, 229, 255, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
      },
      perspective: {
        '1000': '1000px',
      },
      transformStyle: {
        'preserve-3d': 'preserve-3d',
      },
      backfaceVisibility: {
        hidden: 'hidden',
      },
    },
  },
  plugins: [],
}
