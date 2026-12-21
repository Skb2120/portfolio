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
          deep: '#050510',
          base: '#0a0a1a',
          elevated: '#12122a',
          glass: 'rgba(26, 26, 46, 0.6)',
          'glass-strong': 'rgba(26, 26, 46, 0.85)',
        },
        border: {
          subtle: 'rgba(255, 255, 255, 0.06)',
          accent: 'rgba(0, 229, 255, 0.3)',
          emerald: 'rgba(16, 185, 129, 0.3)',
        },
        text: {
          primary: '#ffffff',
          secondary: '#b0b0c8',
          muted: '#6a6a8a',
          inverse: '#0a0a1a',
        },
        neon: {
          cyan: '#00e5ff',
          'cyan-dim': '#00b8d4',
          'cyan-bright': '#67f0ff',
          emerald: '#10b981',
          'emerald-dim': '#059669',
          amber: '#fbbf24',
          'amber-dim': '#f59e0b',
          magenta: '#d946ef',
          red: '#ef4444',
        },
        // Legacy support
        primary: {
          DEFAULT: '#00e5ff',
          dark: '#00b8d4',
          light: '#67f0ff'
        },
        secondary: {
          DEFAULT: '#10b981',
          dark: '#059669',
          light: '#34d399'
        },
        accent: {
          DEFAULT: '#fbbf24',
          dark: '#f59e0b',
          light: '#fcd34d'
        },
        dark: {
          DEFAULT: '#0a0a1a',
          lighter: '#12122a',
          card: '#1a1a2e',
          glass: 'rgba(26, 26, 46, 0.8)'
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