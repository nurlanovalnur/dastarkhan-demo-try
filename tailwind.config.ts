import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "var(--ivory)",
        cream: "var(--cream)",
        ink: "var(--ink)",
        forest: "var(--forest)",
        gold: "var(--gold)",
        terracotta: "var(--terracotta)",
        line: "var(--line)",
        mint: "var(--mint)"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 55px rgba(29, 36, 31, 0.11)",
        panel: "0 12px 32px rgba(18, 61, 45, 0.11)"
      }
    }
  },
  plugins: []
};

export default config;
