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
        overlay: v("overlay"), // elevated surface (popover/sheet/toast)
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
      // APPLE TEXT STYLES (HIG Dynamic Type, "Large" default). rem so the page
      // follows the browser font-size setting. Use these, never text-[Npx].
      fontSize: {
        "large-title": "2.125rem", // 34
        "title-1": "1.75rem", // 28
        "title-2": "1.375rem", // 22
        "title-3": "1.25rem", // 20
        body: "1.0625rem", // 17 — also Headline (add font-semibold)
        callout: "1rem", // 16
        subhead: "0.9375rem", // 15
        footnote: "0.8125rem", // 13
        "caption-1": "0.75rem", // 12
        "caption-2": "0.6875rem", // 11
        numeral: "2.75rem", // 44 — Calendar-widget date only
        // page hero headline (home intro, case-study title) — fluid
        hero: ["clamp(2.4rem, 4.6vw, 3.9rem)", { lineHeight: "1.05", letterSpacing: "-0.022em" }],
      },
      // ELEVATION: bg (0) → widget (1) → inset (inside widget) → overlay (2, floats)
      borderRadius: {
        widget: "26px", // iOS widget corner at web scale
        tile: "14px",
      },
      boxShadow: {
        widget: "var(--widget-shadow)",
        overlay: "var(--overlay-shadow)",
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
