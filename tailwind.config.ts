import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#f8f4ee",
        "cream-deep": "#f1e9dd",
        espresso: "#231712",
        "espresso-soft": "#2f221b",
        gold: "#c88a55",
        "gold-dark": "#b1763f",
        charcoal: "#1c1613",
        sand: "#e5ddd3",
        "sand-dark": "#d6cab9",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "ui-serif", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
