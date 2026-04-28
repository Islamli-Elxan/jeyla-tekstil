import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "80rem",
      },
    },
    extend: {
      colors: {
        cream: {
          50: "#FAF7F2",
          100: "#F5EFE6",
          200: "#EAE0D0",
        },
        sand: {
          300: "#D4C4A8",
        },
        taupe: {
          500: "#9C8B73",
        },
        bronze: {
          600: "#8B6F47",
        },
        espresso: {
          900: "#3D2E1F",
        },
        charcoal: {
          950: "#1A1410",
        },
        gold: {
          accent: "#B8935A",
        },
        background: "#FAF7F2",
        foreground: "#3D2E1F",
        border: "#EAE0D0",
        input: "#EAE0D0",
        ring: "#8B6F47",
        primary: {
          DEFAULT: "#8B6F47",
          foreground: "#FAF7F2",
        },
        secondary: {
          DEFAULT: "#F5EFE6",
          foreground: "#3D2E1F",
        },
        muted: {
          DEFAULT: "#F5EFE6",
          foreground: "#9C8B73",
        },
        accent: {
          DEFAULT: "#EAE0D0",
          foreground: "#3D2E1F",
        },
        destructive: {
          DEFAULT: "#B91C1C",
          foreground: "#FAF7F2",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#3D2E1F",
        },
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#3D2E1F",
        },
      },
      fontFamily: {
        display: ["var(--font-league-spartan)", "var(--font-playfair)", "serif"],
        serif: ["var(--font-cormorant)", "serif"],
        sans: ["var(--font-league-spartan)", "var(--font-inter)", "system-ui", "sans-serif"],
        spartan: ["var(--font-league-spartan)", "sans-serif"],
      },
      fontSize: {
        "display-1": ["clamp(2.75rem, 5vw, 4.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-2": ["clamp(2rem, 4vw, 3rem)", { lineHeight: "1.15", letterSpacing: "-0.015em" }],
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-right": {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
        "slide-out-right": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(100%)" },
        },
        "mega-enter-right": {
          "0%": { opacity: "0", transform: "translateX(24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "mega-enter-left": {
          "0%": { opacity: "0", transform: "translateX(-24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.6s ease-out",
        "fade-up": "fade-up 0.8s ease-out",
        "slide-in-right": "slide-in-right 0.3s ease-out",
        "slide-out-right": "slide-out-right 0.3s ease-out",
        "mega-enter-right": "mega-enter-right 0.3s cubic-bezier(0.22, 1, 0.36, 1) both",
        "mega-enter-left": "mega-enter-left 0.3s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
      transitionTimingFunction: {
        "out-soft": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
