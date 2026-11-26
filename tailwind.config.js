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
          // Design-system tokens (values live in app/globals.css :root). The numbered shades above are legacy.
          DEFAULT: 'var(--bsc-green)',
          deep: 'var(--bsc-green-deep)',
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
        // Legacy aliases: keep these values as they are (older pages rely on them).
        // cream = --bsc-cream, ink = --bsc-ink. `muted` follows --muted-rgb, which flips inside .page-hero.
        cream: '#faf6f0',
        ink: '#1a1a1a',
        muted: 'rgba(var(--muted-rgb), <alpha-value>)',

        // Design-system tokens. Values live in app/globals.css :root (--bsc-*); see components/ui/README.md.
        // They are CSS variables, so opacity modifiers (text-body/50) do not apply; use white/xx on dark bands.
        body: 'var(--bsc-body)',
        'muted-text': 'var(--bsc-muted)',
        line: {
          DEFAULT: 'var(--bsc-line)',
          strong: 'var(--bsc-line-strong)',
        },
        surface: {
          DEFAULT: 'var(--bsc-white)',
          cream: 'var(--bsc-cream)',
          dark: 'var(--bsc-dark)',
        },
        tint: {
          DEFAULT: 'var(--bsc-tint)',
          strong: 'var(--bsc-tint-strong)',
          'on-green': 'var(--bsc-tint-on-green)',
          brand: 'var(--bsc-tint-brand)',
        },
        error: 'var(--bsc-error)',
      },
      boxShadow: {
        'card-hover': 'var(--bsc-shadow-card-hover)',
        menu: 'var(--bsc-shadow-menu)',
        'hero-button': 'var(--bsc-shadow-hero-button)',
      },
      borderRadius: {
        card: 'var(--bsc-radius-card)',
        panel: 'var(--bsc-radius-panel)',
        button: 'var(--bsc-radius-button)',
      },
      maxWidth: {
        container: 'var(--bsc-container)',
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
