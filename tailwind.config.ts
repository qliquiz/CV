import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      colors: {
        ink: {
          950: "#101412",
          900: "#18201d",
          700: "#34413d",
          100: "#eef2ef",
          50: "#f8faf8",
        },
        signal: {
          500: "#2f8f72",
          400: "#4eb391",
          300: "#8ad7bf",
        },
        amberline: {
          500: "#d89435",
          300: "#f0c36d",
        },
        steel: {
          500: "#57728a",
          300: "#a5b7c7",
        },
      },
      boxShadow: {
        soft: "0 22px 70px rgba(16, 20, 18, 0.14)",
        glow: "0 0 0 1px rgba(78, 179, 145, 0.18), 0 20px 80px rgba(47, 143, 114, 0.16)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(340%)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        scan: "scan 5s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
