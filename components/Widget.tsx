"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

// The one surface every bento tile is built on: rounded widget, hairline
// edge, soft lift. `span` sets the grid footprint; `index` staggers the entrance.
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
  /** accessible name for the region */
  label?: string;
}) {
  return (
    <motion.section
      id={id}
      aria-label={label}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay: Math.min(index, 6) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden rounded-widget border border-line/[0.07] bg-widget shadow-widget ${className}`}
    >
      {children}
    </motion.section>
  );
}

// small title row used at the top of most widgets
export function WidgetTitle({ icon, children, right }: { icon?: ReactNode; children: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-[13px] font-semibold text-ink-2">
        {icon}
        {children}
      </div>
      {right}
    </div>
  );
}
