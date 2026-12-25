import type { Config } from 'tailwindcss';

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-space-grotesk)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        // Friendly terminal
        term: {
          bg: '#07090A', // page ground
          panel: '#0A0E0E', // cards, terminal body
          raised: '#0D1212', // terminal chrome, quick buttons
          hover: '#122020',
          deep: '#050707', // inset fields
          line: '#1F2A2A', // hairlines and borders
        },
        mint: {
          DEFAULT: '#5EEAD4', // primary accent
          strong: '#2DD4BF', // borders, focus
          ink: '#04110F', // text on mint
          soft: '#A7F3D0', // tech chips
        },
        ink: '#F2FBF9', // headings
        fg: '#C8D6D3', // body text
        soft: '#B4C8C4', // secondary text
        dim: '#8AA5A0', // captions, prompts
        signal: {
          blue: '#93C5FD',
          violet: '#C4B5FD',
          amber: '#FEBC2E',
          red: '#FCA5A5',
          green: '#28C840',
        },

        // shadcn/ui variables (kept so the components in src/components/ui stay on-palette)
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
        popover: { DEFAULT: 'hsl(var(--popover))', foreground: 'hsl(var(--popover-foreground))' },
        primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
        secondary: { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
        muted: { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
        accent: { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
        destructive: { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      maxWidth: {
        page: '1360px',
      },
      keyframes: {
        'card-in': {
          from: { opacity: '0', transform: 'translateY(36px) scale(0.94)' },
          to: { opacity: '1', transform: 'none' },
        },
        'rise-in': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'none' },
        },
        blink: { '50%': { opacity: '0' } },
      },
      animation: {
        'rise-in': 'rise-in 700ms cubic-bezier(0.2, 0.8, 0.2, 1) both',
        blink: 'blink 1.1s steps(1) infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
