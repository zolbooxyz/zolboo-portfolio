"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// Honour the OS "Reduce motion" setting for every framer animation.
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
