/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        dark: {
          900: '#04040a',
          800: '#08080f',
          700: '#0d0d1a',
          600: '#12122a',
        },
        accent: {
          purple: '#a78bfa',
          cyan: '#38bdf8',
          pink: '#f472b6',
          green: '#34d399',
        }
      },
    },
  },
  plugins: [],
}