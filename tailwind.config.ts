import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0a0a0a',
        charcoal: '#141414',
        steel: '#252525',
        'warm-gray': '#6b6b6b',
        silver: {
          DEFAULT: '#d4d4d4',
          dim: '#9a9a9a',
        },
        ivory: '#f5f2ee',
        crimson: {
          DEFAULT: '#dc2626',
          dark: '#991b1b',
        },
        gold: {
          DEFAULT: '#c9a84c',
        },
      },
      fontFamily: {
        display: ['var(--font-bebas)', 'Impact', 'sans-serif'],
        body: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'fluid-xl':  ['clamp(3rem, 9vw, 8rem)', { lineHeight: '1' }],
        'fluid-2xl': ['clamp(4rem, 13vw, 11rem)', { lineHeight: '1' }],
        'fluid-sm':  ['clamp(0.875rem, 1.5vw, 1rem)', { lineHeight: '1.6' }],
      },
      animation: {
        'pulse-slow':    'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer':       'shimmer 2.5s linear infinite',
        'float':         'float 7s ease-in-out infinite',
        'scroll-bounce': 'scrollBounce 2s ease-in-out infinite',
        'glow-pulse':    'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '0% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-10px)' },
        },
        scrollBounce: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '50%':      { transform: 'translateY(8px)', opacity: '0.4' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.3' },
          '50%':      { opacity: '0.7' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      boxShadow: {
        'glow-sm':    '0 0 20px rgba(220,38,38,0.12)',
        'glow':       '0 0 40px rgba(220,38,38,0.18)',
        'glow-lg':    '0 0 80px rgba(220,38,38,0.22)',
        'gold-glow':  '0 0 30px rgba(201,168,76,0.15)',
        'card':       '0 4px 30px rgba(0,0,0,0.45)',
        'card-hover': '0 20px 60px rgba(0,0,0,0.65), 0 0 40px rgba(220,38,38,0.08)',
      },
    },
  },
  plugins: [],
}

export default config
