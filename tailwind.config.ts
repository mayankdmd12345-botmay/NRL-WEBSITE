import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#080D19",
        secondary: "#101827",
        surface: "#121C2F",
        card: "#0E1626",
        magenta: {
          DEFAULT: "#E91E79",
          hover: "#D8156B",
          glow: "rgba(233, 30, 121, 0.15)",
        },
        electric: {
          DEFAULT: "#168CFF",
          hover: "#0D7BE6",
          glow: "rgba(22, 140, 255, 0.15)",
        },
        text: {
          DEFAULT: "#FFFFFF",
          muted: "#B8C1D1",
          subtle: "#7E8B9F",
        },
        border: {
          DEFAULT: "#273449",
          subtle: "#1C2738",
        },
      },
      fontFamily: {
        tanker: ["'Tanker'", "var(--font-barlow-condensed)", "sans-serif"],
        wide: ["'Syne'", "var(--font-manrope)", "sans-serif"],
        hkg: ["'Unbounded'", "'Syncopate'", "'Syne'", "sans-serif"],
        display: ["'Space Grotesk'", "var(--font-manrope)", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
        heading: ["var(--font-manrope)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        tech: ["var(--font-barlow-condensed)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
