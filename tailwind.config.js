/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Times New Roman", "Georgia", "serif"],
      },
      colors: {
        cyan: { DEFAULT: "#00d4ff" },
        purple: { DEFAULT: "#8b5cf6" },
      },
    },
  },
  plugins: [],
};
