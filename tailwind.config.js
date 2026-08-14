/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#08080a',
        'bg-elevated': '#121214',
        'bg-elevated-2': '#17171a',
        border: '#262629',
        'border-bright': '#3a3a3f',
        hred: '#ff3d24',
        'hred-dim': '#4a140c',
        hblue: '#4d9fff',
        'hblue-dim': '#0f2947',
        hgreen: '#2fdd8f',
        'hgreen-dim': '#0d3a26',
        muted: '#9a9aa0',
        'muted-dim': '#57575c',
      },
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        body: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
