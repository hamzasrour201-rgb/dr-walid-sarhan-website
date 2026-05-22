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
        sage: {
          DEFAULT: "#3A4A4A",
          light: "#4A5A5A",
          dark: "#2A3A3A",
        },
        cream: {
          DEFAULT: "#F7F3ED",
          light: "#FDFAF6",
        },
        gold: {
          DEFAULT: "#B8956A",
          light: "#C9A87D",
          dark: "#A07850",
        },
        charcoal: "#1A1A1A",
        mist: "#E8E4DD",
      },
      fontFamily: {
        tajawal: ["var(--font-tajawal)", "sans-serif"],
        ibm: ["var(--font-ibm-plex-arabic)", "sans-serif"],
        cormorant: ["var(--font-cormorant)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
      },
      animation: {
        marquee: "marquee 35s linear infinite",
        "pulse-slow": "pulse-slow 8s ease-in-out infinite",
        "float-1": "float 6s ease-in-out infinite",
        "float-2": "float 8s ease-in-out infinite 2s",
        "float-3": "float 10s ease-in-out infinite 4s",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-slow": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.3" },
          "50%": { transform: "scale(1.08)", opacity: "0.15" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) translateX(0px)" },
          "33%": { transform: "translateY(-12px) translateX(8px)" },
          "66%": { transform: "translateY(6px) translateX(-6px)" },
        },
      },
      backgroundImage: {
        "noise": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      transitionTimingFunction: {
        "luxury": "cubic-bezier(0.25, 0.1, 0.25, 1)",
        "elegant": "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
