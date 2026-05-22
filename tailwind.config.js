/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#fff9ec',
        parchment: '#f4eddd',
        wood: '#795900',
        leaf: '#2e6a41',
        blossom: '#f5b700',
        ink: '#1e1c12',
        muted: '#504532',
        line: '#d4c5ac',
      },
      fontFamily: {
        display: ['"Noto Serif"', 'Georgia', 'serif'],
        body: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 12px rgba(124, 74, 33, 0.08)',
        lift: '0 18px 40px rgba(51, 48, 37, 0.14)',
      },
    },
  },
  plugins: [],
}
