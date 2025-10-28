// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('daisyui'), // <-- Asegúrate de tener esto
  ],
  daisyui: {
    themes: ["light", "dark", "cupcake"], // Puedes elegir otros temas si quieres
  },
}