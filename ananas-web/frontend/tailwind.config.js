/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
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
