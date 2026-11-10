/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        // white-pineapple palette (keep names stable across the codebase)
        bg:     '#FAF9F5', // pineapple-flesh white
        surface: '#F4F1E7', // cream band (alternate sections)
        'bg-dark': '#0B2C29', // rind dark — footer / dark bands only
        ink:    '#11150F', // warm near-black
        sun:    '#FFC61A', // ripe gold
        'sun-deep': '#C96A00', // caramel gold (AA-safe for large type)
        leaf:   '#2F7A3F', // secondary accent
        lime:   '#9BE564',
        teal:   '#19C3C3',
        coral:  '#FF6B6B',
        violet: '#C79BFF',
        orange: '#FF7B00',

        // shadcn (mapped to the Anans palette, not the generic defaults)
        background: 'var(--bg)',
        foreground: 'var(--ink)',
        card:       { DEFAULT: 'rgba(255,255,255,.65)', foreground: 'var(--ink)' },
        popover:    { DEFAULT: 'rgba(255,255,255,.92)', foreground: 'var(--ink)' },
        primary:    { DEFAULT: 'var(--sun)', foreground: '#2A1D00' },
        secondary:  { DEFAULT: 'var(--leaf)', foreground: '#F5FFF7' },
        muted:      { DEFAULT: 'rgba(17,21,15,.06)', foreground: 'var(--ink)' },
        accent:     { DEFAULT: 'var(--sun-deep)', foreground: '#2A1D00' },
        border:     'var(--edge)',
        input:      'var(--edge)',
        ring:       'var(--leaf)',
      },
      borderRadius: {
        glass: '28px',
      },
      maxWidth: {
        content: '1180px',
      }
    },
  },
  plugins: [],
}
