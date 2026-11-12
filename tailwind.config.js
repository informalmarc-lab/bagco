/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eaf3ec',
          100: '#d2e6d7',
          200: '#a8cdb1',
          300: '#7ab389',
          400: '#4d9165',
          500: '#2c6e43',
          600: '#1e4d2b',
          700: '#173c22',
          800: '#112b19',
          900: '#0b1c10',
        },
        // The gold accent scale is retired (it failed contrast as text). These names now map to brand greens
        // and the kraft border names map to neutral greys, so older pages pick up the homepage palette.
        accent: {
          50: '#eef4ef',
          100: '#dfeae1',
          200: '#c2d9c7',
          300: '#a8cdb1',
          400: '#4d9165',
          500: '#1e4d2b',
          600: '#1e4d2b',
          700: '#173c22',
          800: '#112b19',
          900: '#0b1c10',
        },
        kraft: {
          300: '#c4c4bb',
          400: '#b4b4aa',
          500: '#8c8c86',
        },
        cream: '#faf6f0',
        ink: '#1a1a1a',
        muted: 'rgba(var(--muted-rgb), <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        // Legacy pages use `font-serif` for headings; it now maps to the shared display face.
        serif: ['var(--font-display)', 'var(--font-sans)', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
