/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./**/*.html"],
  theme: {
    extend: {
      fontFamily: { sans: ["Plus Jakarta Sans", "sans-serif"] },
      colors: {
        forest: "#14583c",
        deep: "#103c2b",
        lime: "#c9e66b",
        paper: "#fbfaf6",
        ink: "#17251e",
        muted: "#66736b",
      },
    },
  },
  plugins: [],
};
