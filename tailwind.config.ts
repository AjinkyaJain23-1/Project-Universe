import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        void: '#03050d',
        cosmos: '#060a18',
        nebula: '#0c1228',
        electric: '#3b82f6',
        cyanGlow: '#22d3ee',
        plasma: '#8b5cf6',
        pulsar: '#c084fc',
        amberWarn: '#f59e0b',
        emeraldLive: '#10b981',
        roseAlert: '#f43f5e'
      },
      fontFamily: {
        display: ['var(--font-orbitron)', 'ui-sans-serif', 'system-ui'],
        sans: ['var(--font-space-grotesk)', 'ui-sans-serif', 'system-ui'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'monospace']
      },
      boxShadow: {
        glowCyan: '0 0 24px rgba(34, 211, 238, 0.25)',
        glowBlue: '0 0 28px rgba(59, 130, 246, 0.28)',
        glowPurple: '0 0 28px rgba(139, 92, 246, 0.3)',
        glowAmber: '0 0 24px rgba(245, 158, 11, 0.28)'
      },
      backgroundImage: {
        'radial-space':
          'radial-gradient(ellipse at 20% 20%, rgba(59, 130, 246, 0.14), transparent 45%), radial-gradient(ellipse at 80% 10%, rgba(139, 92, 246, 0.14), transparent 42%), radial-gradient(ellipse at 50% 90%, rgba(34, 211, 238, 0.08), transparent 50%)'
      },
      animation: {
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
        scan: 'scan 8s linear infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' }
        }
      }
    }
  },
  plugins: []
};

export default config;
