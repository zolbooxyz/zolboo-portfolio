import type { Config } from "tailwindcss";

// APPLE SYSTEM palette (Human Interface Guidelines semantic + system colours).
// Every colour is a CSS variable in app/globals.css so dark (default) and
// light swap exactly like iOS. Never hardcode hex in JSX — add a token here.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: v("bg"), // systemBackground (grouped)
        widget: v("widget"), // secondarySystemBackground — widget surface
        inset: v("inset"), // tertiarySystemBackground — rows/tiles inside a widget
        fill: v("fill"), // systemFill (use with /opacity) — segmented track, chips
        thumb: v("thumb"), // segmented-control thumb
        ink: v("ink"), // label
        "ink-2": v("ink-2"), // secondaryLabel
        muted: v("muted"), // systemGray — captions
        line: v("line"), // separator (use with /opacity)
        tint: v("blue"), // app tint: links, buttons, selection
        // system colours — one per widget, like each Apple app owns a colour
        red: v("red"),
        orange: v("orange"),
        yellow: v("yellow"),
        green: v("green"),
        teal: v("teal"),
        blue: v("blue"),
        indigo: v("indigo"),
        purple: v("purple"),
        pink: v("pink"),
        gray: v("gray"),
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", '"SF Pro Text"', "var(--font-inter)", "system-ui", "sans-serif"],
        display: ["-apple-system", "BlinkMacSystemFont", '"SF Pro Display"', "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ['"SF Mono"', "ui-monospace", "Menlo", "monospace"],
      },
      borderRadius: {
        widget: "26px", // iOS widget corner at web scale
        tile: "14px",
      },
      boxShadow: {
        widget: "var(--widget-shadow)",
        thumb: "0 3px 8px rgb(0 0 0 / 0.12), 0 3px 1px rgb(0 0 0 / 0.04)",
      },
      transitionTimingFunction: {
        ios: "cubic-bezier(0.32, 0.72, 0, 1)", // the iOS sheet / spring-ish curve
      },
      keyframes: {
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0.35" } },
      },
      animation: {
        blink: "blink 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
