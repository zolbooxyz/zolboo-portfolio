import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

// iOS button styles. filled = prominent capsule, plain = tinted text + chevron.
// Internal routes ("/…") use next/link; anchors ("#…") and external URLs use <a>.
type Props = {
  href: string;
  children: ReactNode;
  variant?: "filled" | "plain";
  className?: string;
};

const STYLES = {
  filled:
    "press inline-flex items-center justify-center rounded-full bg-tint px-6 py-3 text-body font-medium text-white transition-[filter,transform] hover:brightness-110",
  plain: "group inline-flex items-center text-body font-medium text-tint",
} as const;

export default function Button({ href, children, variant = "filled", className = "" }: Props) {
  const cls = `${STYLES[variant]} ${className}`;
  const body = (
    <>
      {children}
      {variant === "plain" && (
        <ChevronRight size={19} aria-hidden className="transition-transform group-hover:translate-x-0.5" />
      )}
    </>
  );
  // static decks in public/ aren't app routes, so they need a full page load
  const isStatic = href.startsWith("/risk-seminar") || href.endsWith(".html");
  if (href.startsWith("/") && !isStatic) return <Link href={href} className={cls}>{body}</Link>;
  const external = /^https?:/.test(href);
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {body}
    </a>
  );
}
