/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: '#3eaf7c',
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography')
  ]
}
