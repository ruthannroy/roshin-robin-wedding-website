import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#f7f3ea",
        parchment: "#eee5d4",
        forest: "#173b32",
        sage: "#8b9d87",
        champagne: "#c4a56a",
        ink: "#18201d",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "Arial", "sans-serif"],
        script: ["var(--font-great-vibes)", "cursive"],
      },
      boxShadow: {
        luxe: "0 24px 80px rgba(28, 51, 43, 0.14)",
      },
    },
  },
  plugins: [],
} satisfies Config;
