import type { ReactNode } from "react";

// Title 2 section heading (bold, tight) used above and inside widgets.
export default function SectionHeading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`text-title-2 font-bold tracking-tight ${className}`}>{children}</h2>;
}
