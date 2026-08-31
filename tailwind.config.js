/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#EDE8DD',
        paperDim: '#E2DCCC',
        ink: '#181712',
        charcoal: '#211F1A',
        concrete: '#8B8577',
        concreteLight: '#B9B3A2',
        signal: '#FF4D1C',
        signalDim: '#C93E15',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        serif: ['"Fraunces"', 'serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
    },
  },
  plugins: [],
}
