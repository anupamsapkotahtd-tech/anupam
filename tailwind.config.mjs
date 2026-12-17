/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        espresso: '#211B17',
        coffee: '#704A32',
        caramel: '#C9A078',
        cream: '#F4EDE2',
        sand: '#E8D9C8',
        ink: '#2A211C'
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Serif Devanagari"', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 40px rgba(33,27,23,0.08)'
      }
    },
  },
  plugins: [],
}
