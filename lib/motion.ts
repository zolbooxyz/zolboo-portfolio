// MOTION TOKENS — the only springs/curves the UI uses. Reduced-motion is
// handled globally by <MotionProvider> (framer) and globals.css (CSS).
import type { Transition } from "framer-motion";

export const IOS_EASE = [0.32, 0.72, 0, 1] as const;

export const motionTokens = {
  // widget / card entrance — soft, slight settle
  gentle: { type: "spring", stiffness: 260, damping: 28 },
  // selection thumbs, highlights — quick, no overshoot
  snappy: { type: "spring", stiffness: 400, damping: 34 },
  // cross-fade of detail panels
  fade: { duration: 0.22, ease: IOS_EASE },
  // data reveal (rings, bars)
  reveal: { duration: 1.4, ease: IOS_EASE },
} satisfies Record<string, Transition>;

// stagger step for lists of widgets, capped so late items don't lag
export const stagger = (i: number) => Math.min(i, 8) * 0.04;
