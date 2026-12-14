"use client";

import { motion } from "framer-motion";
import { motionTokens, stagger } from "@/lib/motion";
import type { ReactNode } from "react";

// iOS-style widget surface: continuous-corner card, no border, spring entrance.
export default function Widget({
  children,
  className = "",
  index = 0,
  id,
  label,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
  id?: string;
  label?: string;
}) {
  return (
    <motion.section
      id={id}
      aria-label={label}
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ ...motionTokens.gentle, delay: stagger(index) }}
      className={`relative overflow-hidden rounded-widget bg-widget shadow-widget ${className}`}
    >
      {children}
    </motion.section>
  );
}

// Health/Reminders-style header: tinted glyph + tinted title, grey caption right.
// `tint` is a Tailwind text colour class, e.g. "text-red".
export function WidgetTitle({
  icon,
  children,
  right,
  tint = "text-tint",
}: {
  icon?: ReactNode;
  children: ReactNode;
  right?: ReactNode;
  tint?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className={`flex items-center gap-1.5 text-subhead font-semibold ${tint}`}>
        {icon}
        {children}
      </div>
      {right && <div className="text-footnote text-muted">{right}</div>}
    </div>
  );
}
