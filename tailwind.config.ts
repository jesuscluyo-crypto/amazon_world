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
        // Amazonas Sereno - River colors
        "river-deep": "#0F172A",
        "river-mist": "#E2E8F0",
        "amazon-slate": "#2D3748",

        // Material Design 3 palette
        primary: {
          50: "#d6e3ff",
          100: "#adc7f7",
          200: "#8bb0f3",
          300: "#6999ef",
          400: "#5589ed",
          500: "#4178eb",
          600: "#3961d9",
          700: "#3146b8",
          800: "#2d3c99",
          900: "#1a365d",
          950: "#0F172A",
        },
        "on-primary": "#ffffff",
        "primary-container": "#1a365d",
        "on-primary-container": "#86a0cd",
        "inverse-primary": "#adc7f7",

        secondary: {
          50: "#d8e3fa",
          100: "#bcc7dd",
          200: "#a0afc1",
          300: "#8697a5",
          400: "#727f92",
          500: "#5e677f",
          600: "#545f72",
          700: "#4a5568",
          800: "#404a5f",
          900: "#36425a",
        },
        "on-secondary": "#ffffff",
        "secondary-container": "#d5e0f7",
        "on-secondary-container": "#586377",

        tertiary: {
          50: "#cbe6ff",
          100: "#8ecdff",
          200: "#63b3ed",
          300: "#3b9fd9",
          400: "#2b8bc8",
          500: "#1b78b7",
          600: "#0d66a0",
          700: "#004b71",
          800: "#003957",
          900: "#002337",
        },
        "on-tertiary": "#ffffff",
        "tertiary-container": "#003957",
        "on-tertiary-container": "#54a5df",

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
        "on-surface-variant": "#43474e",
        "inverse-surface": "#2d3133",
        "inverse-on-surface": "#eef1f3",
        "surface-tint": "#455f88",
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
        display: ['"Libre Franklin"', "sans-serif"],
        headline: ['"Libre Franklin"', "sans-serif"],
        sans: ['"Source Sans 3"', "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        serif: ['"Libre Franklin"', "sans-serif"],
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
