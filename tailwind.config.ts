import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: "#f1f8f2",
          100: "#dcefdf",
          500: "#3f9a55",
          600: "#2f7d43",
          700: "#256338",
        },
      },
    },
  },
  plugins: [],
};

export default config;
