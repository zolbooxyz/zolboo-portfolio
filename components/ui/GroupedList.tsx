import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

// Settings-style inset grouped list. Rows get iOS inset separators
// (the hairline starts at the text, not the card edge) automatically.
export default function GroupedList({
  header,
  children,
  className = "",
}: {
  header?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      {header && <div className="label mb-1.5 pl-4">{header}</div>}
      <div className="overflow-hidden rounded-tile bg-widget shadow-widget [&>*+*>*]:border-t [&>*+*>*]:border-line/30">
        {children}
      </div>
    </div>
  );
}

// One row. Either label/value (Settings detail), or free children.
// With href the whole row is a link with a trailing chevron.
export function ListRow({
  label,
  value,
  children,
  href,
}: {
  label?: ReactNode;
  value?: ReactNode;
  children?: ReactNode;
  href?: string;
}) {
  const inner = (
    <div className="flex w-full items-center justify-between gap-4 py-3 pr-4">
      <div className="min-w-0 flex-1">
        {label !== undefined ? (
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-subhead">{label}</span>
            {value !== undefined && <span className="text-right text-subhead text-ink-2">{value}</span>}
          </div>
        ) : null}
        {children}
      </div>
      {href && <ChevronRight size={20} aria-hidden className="shrink-0 text-muted/70 transition-transform group-hover:translate-x-0.5" />}
    </div>
  );
  return href ? (
    <Link href={href} className="press-row group block pl-4 transition-colors hover:bg-fill/10">
      {inner}
    </Link>
  ) : (
    <div className="pl-4">{inner}</div>
  );
}
