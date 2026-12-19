/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#FFC107", soft: "#FFF8E6", gold: "#D98A00", dark: "#A86400", line: "#EADFC4" },
        ink: { DEFAULT: "#111111", soft: "#1c1c1c" },
      },
      backgroundImage: {
        "brand-grad": "linear-gradient(135deg,#FFD54A 0%,#F59E0B 55%,#C2570A 100%)",
      },
      boxShadow: { card: "0 10px 30px rgba(17,17,17,.08)" },
    },
  },
  plugins: [],
};
