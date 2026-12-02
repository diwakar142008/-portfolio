import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#C6F36B",
          foreground: "#0B0E11",
        },
        secondary: {
          DEFAULT: "#9EAFFF",
          foreground: "#F2F4EE",
        },
        accent: {
          DEFAULT: "#E4E9DF",
          foreground: "#0B0E11",
        },
        background: "#0B0E11",
        foreground: "#F2F4EE",
        muted: {
          DEFAULT: "#171D20",
          foreground: "#9AA49E",
        },
        card: {
          DEFAULT: "rgba(20, 20, 35, 0.6)",
          foreground: "#F2F4EE",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      animation: {
        aurora: "aurora 20s ease-in-out infinite",
        float: "float 15s infinite",
        "spin-slow": "spin 3s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 3s infinite",
      },
      keyframes: {
        aurora: {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "33%": { transform: "translate(-5%, 5%) rotate(120deg)" },
          "66%": { transform: "translate(5%, -5%) rotate(240deg)" },
        },
        float: {
          "0%, 100%": {
            transform: "translateY(0) translateX(0)",
            opacity: "0",
          },
          "10%": { opacity: "0.5" },
          "90%": { opacity: "0.5" },
          "100%": {
            transform: "translateY(-100vh) translateX(100px)",
            opacity: "0",
          },
        },
        shimmer: {
          "0%": {
            transform: "translateX(-100%) translateY(-100%) rotate(45deg)",
          },
          "100%": {
            transform: "translateX(100%) translateY(100%) rotate(45deg)",
          },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
export default config;
