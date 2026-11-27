module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  "#faf6f6",
          100: "#f3e9eb",
          200: "#e6d3d7",
          300: "#d4b3ba",
          400: "#b98591",
          500: "#8a3a4d",
          600: "#6e1a2f",
          700: "#5a1224",
          800: "#3a0a17",
          900: "#26060f",
        },
        bg: {
          50:  "#fdfbfb",
          100: "#fbf8f8",
          200: "#f3ecee",
          300: "#e8e2dc",
          400: "#e0d9d2",
          500: "#d8d0c8",
          600: "#d0c8c0",
          700: "#c8c0b8",
          800: "#c0b8b0",
          900: "#a89880",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
