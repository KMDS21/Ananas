/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bagel Fat One"', 'cursive'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg:     '#0B2C29',
        ink:    '#FFF8E7',
        sun:    '#FFC93C',
        lime:   '#9BE564',
        teal:   '#19C3C3',
        coral:  '#FF6B6B',
        violet: '#C79BFF',
        orange: '#FF7B00',

        // shadcn (mapped to the Anans palette, not the generic defaults)
        background: 'var(--bg)',
        foreground: 'var(--ink)',
        card:       { DEFAULT: 'rgba(255,255,255,.12)', foreground: 'var(--ink)' },
        popover:    { DEFAULT: 'rgba(255,255,255,.12)', foreground: 'var(--ink)' },
        primary:    { DEFAULT: 'var(--sun)', foreground: '#2A1D00' },
        secondary:  { DEFAULT: 'var(--lime)', foreground: '#2A1D00' },
        muted:      { DEFAULT: 'rgba(255,255,255,.18)', foreground: 'var(--ink)' },
        accent:     { DEFAULT: 'var(--teal)', foreground: '#00302E' },
        border:     'var(--edge)',
        input:      'var(--edge)',
        ring:       'var(--teal)',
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
