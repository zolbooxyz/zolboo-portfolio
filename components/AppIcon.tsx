import type { LucideIcon } from "lucide-react";

// Home-screen style icon: continuous-corner tile with a vertical gradient and a
// white glyph. Our own generic glyphs — never real app logos.
// `tone` picks the gradient (pairs of system-colour tokens).
const TONES = {
  red: "from-red to-pink",
  orange: "from-yellow to-orange",
  green: "from-green to-teal",
  blue: "from-teal to-blue",
  indigo: "from-blue to-indigo",
  purple: "from-purple to-indigo",
  pink: "from-pink to-purple",
  gray: "from-gray to-inset",
} as const;

export type Tone = keyof typeof TONES;

export default function AppIcon({
  icon: Icon,
  tone,
  size = 56,
}: {
  icon: LucideIcon;
  tone: Tone;
  size?: number;
}) {
  return (
    <span
      className={`grid shrink-0 place-items-center bg-gradient-to-b text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] ${TONES[tone]}`}
      style={{ width: size, height: size, borderRadius: size * 0.225 }}
      aria-hidden
    >
      <Icon size={size * 0.5} strokeWidth={2.2} />
    </span>
  );
}
