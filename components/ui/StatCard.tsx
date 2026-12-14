import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import Widget from "@/components/Widget";

// Health "Summary" card: tinted glyph + label, large tabular value.
// `tint` is a Tailwind text colour class, e.g. "text-pink".
export default function StatCard({
  icon: Icon,
  label,
  value,
  tint = "text-tint",
  index = 0,
}: {
  icon: LucideIcon;
  label: ReactNode;
  value: ReactNode;
  tint?: string;
  index?: number;
}) {
  return (
    <Widget index={index} className="p-4">
      <div className={`flex items-center gap-1.5 text-subhead font-semibold ${tint}`}>
        <Icon size={16} strokeWidth={2.6} aria-hidden />
        <span className="block truncate first-letter:uppercase">{label}</span>
      </div>
      <div className="mt-5 text-large-title font-bold leading-none tracking-tight tabular">{value}</div>
    </Widget>
  );
}
