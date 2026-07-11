import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // StringTune-style single dark theme (CSS-var driven for alpha support)
        bg: "rgb(var(--bg) / <alpha-value>)", // #101214 near-black
        fg: "rgb(var(--fg) / <alpha-value>)", // #FFFFFF
        muted: "rgb(var(--muted) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-2": "rgb(var(--surface-2) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)", // #F4FF1E electric yellow
        highlight: "rgb(var(--highlight) / <alpha-value>)", // yellow (text accent)
        "on-accent": "rgb(var(--on-accent) / <alpha-value>)", // #101214 on yellow
        line: "rgb(var(--line) / 0.14)",
        "line-strong": "rgb(var(--line) / 0.3)",
        // Fixed palette (from the reference)
        paper: "#E6DFE4", // light-inverted section bg
        ink: "#101214", // dark text on paper
        red: "#FF4F36",
        blue: "#3687FF",
        green: "#4DBF9D",
        berry: "#C8C2CF",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Archivo", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "fluid-sm": "clamp(0.78rem, 0.72rem + 0.28vw, 0.9rem)",
        "fluid-base": "clamp(1rem, 0.9rem + 0.4vw, 1.125rem)",
        "fluid-lg": "clamp(1.25rem, 1rem + 1.2vw, 2rem)",
        "fluid-xl": "clamp(2rem, 1.2rem + 3.5vw, 4.5rem)",
        "fluid-2xl": "clamp(3rem, 1rem + 9vw, 9rem)",
        hero: "clamp(3rem, 0.5rem + 12vw, 13rem)",
        giant: "clamp(4rem, 0.5rem + 16.5vw, 18rem)",
      },
      letterSpacing: {
        tightest: "-0.055em",
        tighter: "-0.03em",
      },
      lineHeight: {
        none: "0.82",
        tight: "0.9",
      },
      maxWidth: {
        editorial: "64ch",
      },
      transitionTimingFunction: {
        // Ported from the reference's easing set
        cubic: "cubic-bezier(0.35, 0.35, 0, 1)",
        smooth: "cubic-bezier(0.5, 0, 0.3, 1)",
        "smooth-alt": "cubic-bezier(0.6, 0, 0.05, 1)",
        fast: "cubic-bezier(0, 0.81, 0.35, 1)",
        brew: "cubic-bezier(0.16, 1, 0.3, 1)",
        "brew-in-out": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      transitionDuration: {
        "400": "400ms",
        "600": "600ms",
        "900": "900ms",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        "drift-a": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(6%, -4%) scale(1.15)" },
        },
        "drift-b": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-5%, 5%) scale(1.1)" },
        },
        wave: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        steam: {
          "0%": { transform: "translateY(20%) scaleY(0.9)", opacity: "0" },
          "25%": { opacity: "0.5" },
          "100%": { transform: "translateY(-150%) scaleY(1.1)", opacity: "0" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.2" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
        "marquee-reverse": "marquee-reverse 34s linear infinite",
        "drift-a": "drift-a 14s ease-in-out infinite",
        "drift-b": "drift-b 18s ease-in-out infinite",
        wave: "wave 9s linear infinite",
        "wave-slow": "wave 15s linear infinite",
        steam: "steam 7s ease-in-out infinite",
        blink: "blink 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
