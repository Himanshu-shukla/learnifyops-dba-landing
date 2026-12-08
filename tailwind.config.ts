import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          teal: '#065242',
          'teal-deep': '#043D31',
          'teal-soft': '#0A6854',
          forest: '#042B23',
          obsidian: '#0E1418',
          charcoal: '#11181C',
          amber: '#F5A623',
          'amber-hover': '#E09112',
          sand: '#F5F2EB',
          mist: '#F5F7F7',
          mint: '#E8F3F0',
          border: '#E2E7E6',
          ink: '#131C20',
          muted: '#526066',
        },
      },
      fontFamily: {
        display: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'editorial-card': '0 24px 60px -15px rgba(4, 43, 35, 0.14), 0 4px 16px -4px rgba(14, 20, 24, 0.06)',
        'subtle-lift': '0 14px 34px -12px rgba(6, 82, 66, 0.12)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};

export default config;
