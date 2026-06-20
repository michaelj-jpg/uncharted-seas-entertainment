import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'nautical-blue': '#1e3a8a',
        'deep-ocean': '#020617',
        'neon-green': '#39ff14',
        'siren-red': '#ef4444',
        navy: '#002D62',
        sky: '#89CFF0',
        champagne: '#F7E7CE',
        crisp: '#FFFFFF',
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'],
        montserrat: ['var(--font-montserrat)', 'sans-serif'],
        pacifico: ['var(--font-pacifico)', 'cursive'],
        lato: ['var(--font-lato)', 'sans-serif'],
        seaweed: ['var(--font-seaweed)', 'cursive'],
        roboto: ['var(--font-roboto)', 'sans-serif'],
        surfer: ['var(--font-surfer)', 'cursive'],
        opensans: ['var(--font-opensans)', 'sans-serif'],
        lavishly: ['var(--font-lavishly)', 'cursive'],
        cookie: ['var(--font-cookie)', 'cursive'],
        cinzel: ['var(--font-cinzel)', 'serif'],
        rouge: ['var(--font-rouge-script)', 'cursive'],
      },
      keyframes: {
        stageLights: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        'stage-lights': 'stageLights 15s ease infinite',
      },
      backgroundSize: {
        'zoom': '400% 400%',
      },
    },
  },
  plugins: [],
} satisfies Config;
