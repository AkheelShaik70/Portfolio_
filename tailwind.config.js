/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#050B18',
        panel: '#0A1426',
        cyan: { DEFAULT: '#00E5FF' },
        teal: { DEFAULT: '#00D5C0' },
        violet: { DEFAULT: '#8B5CF6' },
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(0,229,255,.35)',
        'glow-violet': '0 0 30px rgba(139,92,246,.3)',
      },
    },
  },
  plugins: [],
}
