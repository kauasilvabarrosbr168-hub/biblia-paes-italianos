import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.25rem", screens: { "2xl": "1100px" } },
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      colors: {
        creme: "#FBF6EE",
        farinha: "#F3E9D8",
        casca: "#7A3E1D",
        forno: "#2B1A12",
        tomate: "#C8362B",
        manjericao: "#1F7A3A",
        "manjericao-escuro": "#16602C",
        dourado: "#E2A93B",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
        pulsar: { "0%,100%": { transform: "scale(1)" }, "50%": { transform: "scale(1.03)" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        pulsar: "pulsar 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
