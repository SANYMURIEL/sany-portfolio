/** @type {import('tailwindcss').Config} */
module.exports = {
  // Active la gestion du mode sombre via la classe 'dark' sur l'élément <html>
  
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
    darkMode: 'class',
  theme: {
    extend: {}, // La section extend est vide comme demandé
  },
  plugins: [],
};
