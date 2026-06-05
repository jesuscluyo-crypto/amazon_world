import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0fdf4",
          100: "#e0f2e0",
          600: "#2D5F4F",
          700: "#1A3A2E",
          900: "#0f2416",
        },
        secondary: {
          50: "#fffbf5",
          100: "#ffebd1",
          600: "#C89456",
          700: "#8B6F47",
          900: "#4a3f2b",
        },
        tertiary: {
          50: "#f0f7fb",
          600: "#1E5A7A",
          700: "#0F3D52",
          900: "#082a3a",
        },
        earth: {
          50: "#fefdfb",
          100: "#fbf9f4",
          200: "#f5efe6",
          300: "#f0e0cc",
          400: "#D4B896",
          500: "#a89874",
          600: "#8B6F47",
          700: "#4a3f2b",
        },
      },
      fontFamily: {
        serif: ['"Literata"', "Georgia", "serif"],
        sans: ['"Montserrat"', "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      borderRadius: {
        full: "9999px",
      },
    },
  },
  plugins: [],
};
export default config;
