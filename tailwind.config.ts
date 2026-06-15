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
        // Selva Viva - Amazon World palette
        "river-deep": "#14301F",
        "river-mist": "#FAF3E0",
        "amazon-slate": "#4F4F4F",
        accent: "#FF9F29",

        primary: {
          DEFAULT: "#1A4D2E",
          50: "#E7F0E9",
          100: "#C3DACB",
          200: "#9CC2AA",
          300: "#73A988",
          400: "#4D8F69",
          500: "#2F6E46",
          600: "#1A4D2E",
          700: "#15401F",
          800: "#10331A",
          900: "#0A2412",
          950: "#14301F",
        },
        "on-primary": "#ffffff",
        "primary-container": "#1A4D2E",
        "on-primary-container": "#FAF3E0",
        "inverse-primary": "#9CC2AA",

        "primary-fixed": "#FAF3E0",
        "primary-fixed-dim": "#FF9F29",
        "on-primary-fixed": "#1A4D2E",
        "on-primary-fixed-variant": "#15401F",

        secondary: {
          DEFAULT: "#4F4F4F",
          50: "#FFF4E5",
          100: "#FFE3BF",
          200: "#FFCD8A",
          300: "#FFB755",
          400: "#FF9F29",
          500: "#F08A0C",
          600: "#4F4F4F",
          700: "#3D3D3D",
          800: "#2C2C2C",
          900: "#1F1F1F",
        },
        "on-secondary": "#ffffff",
        "secondary-container": "#FFE3BF",
        "on-secondary-container": "#4F4F4F",

        tertiary: {
          DEFAULT: "#FAF3E0",
          50: "#FFFFFF",
          100: "#FEFCF7",
          200: "#FAF3E0",
          300: "#F3E7CC",
          400: "#ECDAB6",
          500: "#E3CB9C",
          600: "#CBAE7B",
          700: "#AC8E5D",
          800: "#8D7345",
          900: "#6E5933",
        },
        "on-tertiary": "#1A4D2E",
        "tertiary-container": "#FAF3E0",
        "on-tertiary-container": "#4F4F4F",

        // Surfaces
        surface: "#f7fafc",
        "surface-bright": "#f7fafc",
        "surface-dim": "#d7dadc",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f1f4f6",
        "surface-container": "#ebeef0",
        "surface-container-high": "#e5e9eb",
        "surface-container-highest": "#e0e3e5",
        "on-surface": "#181c1e",
        "on-surface-variant": "#4F4F4F",
        "inverse-surface": "#2d3133",
        "inverse-on-surface": "#eef1f3",
        "surface-tint": "#1A4D2E",
        "surface-glass": "rgba(255, 255, 255, 0.85)",

        // Outlines
        outline: "#74777f",
        "outline-variant": "#c4c6cf",

        // Error
        error: "#ba1a1a",
        "on-error": "#ffffff",
        "error-container": "#ffdad6",
        "on-error-container": "#93000a",

        // Background
        background: "#f7fafc",
        "on-background": "#181c1e",
      },
      fontFamily: {
        display: ['"Fraunces"', "serif"],
        headline: ['"Fraunces"', "serif"],
        sans: ['"Plus Jakarta Sans"', "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        serif: ['"Fraunces"', "serif"],
      },
      fontSize: {
        // Display
        "display-lg": ["48px", { lineHeight: "56px", fontWeight: "700", letterSpacing: "-0.02em" }],
        "display-lg-mobile": ["36px", { lineHeight: "44px", fontWeight: "700", letterSpacing: "-0.01em" }],

        // Headline
        "headline-md": ["32px", { lineHeight: "40px", fontWeight: "600" }],
        "headline-sm": ["24px", { lineHeight: "32px", fontWeight: "600" }],

        // Body
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],

        // Label
        "label-upper": ["12px", { lineHeight: "16px", fontWeight: "700", letterSpacing: "0.1em" }],

        // Button
        "button-text": ["14px", { lineHeight: "20px", fontWeight: "600" }],
      },
      spacing: {
        "container-max": "1280px",
        "gutter": "24px",
        "margin-mobile": "16px",
        "margin-desktop": "64px",
        "section-gap": "120px",
        "stack-sm": "8px",
        "stack-md": "16px",
        "stack-lg": "32px",
      },
      borderRadius: {
        sm: "0.125rem",
        DEFAULT: "0.25rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
      maxWidth: {
        "container": "1280px",
      },
      boxShadow: {
        sm: "0px 4px 20px rgba(0, 0, 0, 0.05)",
        md: "0px 8px 30px rgba(0, 0, 0, 0.08)",
        lg: "0px 12px 40px rgba(0, 0, 0, 0.1)",
      },
      backdropBlur: {
        xs: "4px",
        sm: "10px",
      },
    },
  },
  plugins: [],
};
export default config;
