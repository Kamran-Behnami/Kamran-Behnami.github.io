import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep navy base — mirrors the README header (#0a192f).
        navy: {
          DEFAULT: "#0a192f",
          900: "#0a192f",
          800: "#0d1f3a",
          700: "#112240",
          600: "#1b3358",
          500: "#233554",
        },
        // Blue / cyan accent ramp from the README badges & theme.
        accent: {
          DEFAULT: "#3b82f6",
          dark: "#1d4ed8",
          deep: "#1e40af",
          sky: "#38bdf8",
        },
        // Slate text tones (tokyonight-ish).
        slate: {
          light: "#ccd6f6",
          DEFAULT: "#a8b2d1",
          dark: "#8892b0",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(59,130,246,0.25), 0 18px 40px -12px rgba(59,130,246,0.35)",
        card: "0 10px 30px -15px rgba(2,12,27,0.7)",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(136,146,176,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(136,146,176,0.06) 1px, transparent 1px)",
        "accent-gradient":
          "linear-gradient(135deg, #38bdf8 0%, #3b82f6 50%, #1d4ed8 100%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -40px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.95)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "fade-in": "fade-in 0.8s ease forwards",
        blob: "blob 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
