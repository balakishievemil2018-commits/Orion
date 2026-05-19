import forms from '@tailwindcss/forms'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#F0F4F8',
        ink: '#0F172A',
        muted: '#64748B',
        accent: {
          DEFAULT: '#3B82F6',
          soft: '#E8F1FF',
          deep: '#2563EB',
        },
        night: '#0B0F14',
        night2: '#121826',
      },
      fontFamily: {
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        soft: '0 24px 80px -20px rgba(15, 23, 42, 0.12)',
        glow: '0 0 0 1px rgba(59, 130, 246, 0.15), 0 20px 50px -15px rgba(59, 130, 246, 0.35)',
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)',
      },
    },
  },
  plugins: [forms],
}
