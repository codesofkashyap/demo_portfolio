import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        phosphor: '#71f7c6',
        electric: '#39a5ff',
        amber: '#ffd166',
        ink: '#070b12',
        panel: '#171b24',
        bevel: '#b9c3d0'
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      boxShadow: {
        crt: '0 0 24px rgba(57, 165, 255, 0.16), inset 0 0 30px rgba(113, 247, 198, 0.04)',
        pixel: '4px 4px 0 rgba(0, 0, 0, 0.45)',
        glow: '0 0 28px rgba(113, 247, 198, 0.18)'
      },
      backgroundImage: {
        'retro-grid':
          'linear-gradient(rgba(57,165,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(57,165,255,0.07) 1px, transparent 1px)',
        'scanline':
          'repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 4px)'
      },
      keyframes: {
        blink: {
          '0%, 48%': { opacity: '1' },
          '49%, 100%': { opacity: '0' }
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' }
        }
      },
      animation: {
        blink: 'blink 1s steps(1) infinite',
        floaty: 'floaty 4s ease-in-out infinite'
      }
    }
  },
  plugins: []
};

export default config;
