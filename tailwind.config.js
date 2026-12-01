/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050505',
          900: '#0B0B0B',
          850: '#111111',
          800: '#181818',
        },
        paper: '#F5F5F5',
        dim: '#A0A0A0',
        mute: '#707070',
        accent: '#D8D8D8',
      },
      fontFamily: {
        display: ['"Inter Tight"', 'Vazirmatn', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'Vazirmatn', 'system-ui', 'sans-serif'],
        fa: ['Vazirmatn', 'Tahoma', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.05em',
      },
      maxWidth: {
        shell: '1240px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      opacity: {
        8: '0.08',
        12: '0.12',
        15: '0.15',
        35: '0.35',
        45: '0.45',
        55: '0.55',
        65: '0.65',
        85: '0.85',
        97: '0.97',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -14px, 0)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        floatSlow: 'floatSlow 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
