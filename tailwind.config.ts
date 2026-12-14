import type { Config } from "tailwindcss";

// WIDGET BENTO palette. Every colour is a CSS variable (see app/globals.css)
// so dark (default) and light themes swap without touching JSX.
// Never hardcode hex in JSX — add a token here instead.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: v("bg"), // page
        widget: v("widget"), // widget surface
        inset: v("inset"), // wells inside a widget (rows, chips, canvas)
        ink: v("ink"), // primary text
        "ink-2": v("ink-2"), // secondary text (the grey half of the headline)
        muted: v("muted"), // captions
        line: v("line"), // hairlines (use with /opacity)
        signal: v("signal"), // the one accent: connectors, live dots, CTAs
        "signal-ink": v("signal-ink"), // signal as text (AA on widget)
        positive: v("positive"), // "available", "done", KPI up
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        widget: "28px",
        tile: "16px",
      },
      transitionTimingFunction: {
        reveal: "cubic-bezier(0.16, 1, 0.3, 1)",
        snap: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      boxShadow: {
        widget: "0 1px 0 rgb(var(--hi) / 0.06) inset, 0 12px 32px -20px rgb(0 0 0 / 0.45)",
      },
      keyframes: {
        dash: { to: { strokeDashoffset: "-16" } },
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.3" } },
      },
      animation: {
        dash: "dash 0.9s linear infinite",
        blink: "blink 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
