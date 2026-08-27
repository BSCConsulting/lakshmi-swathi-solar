import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1B3A",
          50: "#EEF2FF",
          100: "#D9E2F5",
          200: "#A8B8D8",
          700: "#1A2F5A",
          800: "#122246",
          900: "#0B1B3A",
          950: "#071226",
        },
        solar: {
          DEFAULT: "#1E40AF",
          50: "#EFF4FF",
          100: "#DBE6FE",
          200: "#BFDBFE",
          500: "#3B82F6",
          600: "#1E40AF",
          700: "#1E3A8A",
          800: "#1E3A8A",
        },
        sun: {
          DEFAULT: "#F97316",
          50: "#FFF7ED",
          100: "#FFEDD5",
          200: "#FED7AA",
          300: "#FDBA74",
          400: "#FB923C",
          500: "#F97316",
          600: "#EA580C",
          700: "#C2410C",
          800: "#9A3412",
        },
        bronze: {
          DEFAULT: "#B45309",
          50: "#FEF6E7",
          100: "#F5E6C8",
          200: "#E8D4A8",
          400: "#D4A017",
          500: "#C9A227",
          600: "#B45309",
          700: "#92400E",
          800: "#78350F",
        },
        cream: {
          DEFAULT: "#FBF7F0",
          100: "#F7F1E6",
          200: "#EFE6D4",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
        telugu: ["var(--font-telugu)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 18px 50px -18px rgba(11, 27, 58, 0.28)",
        glow: "0 0 40px rgba(249, 115, 22, 0.35)",
      },
      backgroundImage: {
        "solar-grid":
          "linear-gradient(rgba(30,64,175,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(30,64,175,0.06) 1px, transparent 1px)",
        "hero-radial":
          "radial-gradient(ellipse 80% 60% at 70% 10%, rgba(249,115,22,0.28), transparent 55%), radial-gradient(ellipse 50% 40% at 10% 80%, rgba(30,64,175,0.45), transparent 50%)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.65" },
        },
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
