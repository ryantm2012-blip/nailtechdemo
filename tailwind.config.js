/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        editorial: ['"Cormorant Garamond"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        script: ['"Great Vibes"', '"Cormorant Garamond"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      colors: {
        'dusty-rose': '#C98F9A',
        'champagne-gold': '#D6B77B',
        'cream-ivory': '#FFF9F3',
        'soft-blush': '#F6E5E7',
        'deep-burgundy': '#572B3A',
        'muted-mauve': '#B58C9B',
        'warm-beige': '#E9D9CC',
        'dark-espresso': '#33252A',
      },
    },
  },
  plugins: [],
};
