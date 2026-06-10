import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        background: "var(--background)",
        surface: "var(--surface)",
        "surface-border": "var(--surface-border)",
        accent: "var(--accent)",
        "accent-muted": "var(--accent-muted)",
        "accent-border": "var(--accent-border)",
      },
      boxShadow: {
        "accent-glow": "var(--accent-glow)",
      },
    },
  },
  plugins: [],
};
export default config;
