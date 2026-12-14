import type { ReactNode } from "react";

// Neutral capsule for tags/tools (systemFill background, secondary label).
export default function Chip({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`rounded-full bg-fill/20 px-2.5 py-0.5 text-footnote text-ink-2 ${className}`}>{children}</span>;
}
