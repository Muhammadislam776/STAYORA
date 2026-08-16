/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1F33',
          dark: '#071524',
          light: '#132B45',
          soft: '#1E3A5F',
        },
        royal: {
          DEFAULT: '#1D4ED8',
          hover: '#1E40AF',
          light: '#3B82F6',
        },
        gold: {
          DEFAULT: '#D4A72C',
          warm: '#F5B942',
          light: '#FDE68A',
          dark: '#B3861B',
          glow: 'rgba(212, 167, 44, 0.25)',
        },
        ivory: {
          DEFAULT: '#FAF8F3',
          card: '#FFFFFF',
          dark: '#F3EFE6',
        },
        slate: {
          text: '#172033',
          muted: '#64748B',
        },
        emerald: {
          DEFAULT: '#16A34A',
          light: '#DCFCE7',
        },
        amber: {
          DEFAULT: '#F59E0B',
          light: '#FEF3C7',
        },
        rose: {
          DEFAULT: '#DC2626',
          light: '#FEE2E2',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Cinzel', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 25px rgba(212, 167, 44, 0.2)',
        'gold-card': '0 10px 30px -5px rgba(11, 31, 51, 0.1), 0 0 15px rgba(212, 167, 44, 0.15)',
        'luxury': '0 20px 40px -15px rgba(11, 31, 51, 0.12)',
        'lift': '0 15px 30px -10px rgba(11, 31, 51, 0.25)',
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, #0B1F33 0%, #132B45 50%, #071524 100%)',
        'gold-gradient': 'linear-gradient(135deg, #D4A72C 0%, #F5B942 100%)',
        'ivory-gradient': 'linear-gradient(180deg, #FFFFFF 0%, #FAF8F3 100%)',
      }
    },
  },
  plugins: [],
}
