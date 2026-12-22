"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { animate, motion, useReducedMotion } from "framer-motion";
import { IOS_EASE } from "@/lib/motion";

// Kinetic type for the film. Positions are px on the 1280×720 text stage.

// words rise out of a mask one after another
export function Words({ children, className = "", delay = 0.25 }: { children: string; className?: string; delay?: number }) {
  return (
    <span className={`block ${className}`} aria-label={children}>
      {children.split(" ").map((w, i) => (
        <span key={i} aria-hidden className="-mb-[0.18em] inline-block overflow-hidden pb-[0.18em] align-top">
          <motion.span
            className="inline-block whitespace-pre"
            initial={{ y: "115%", rotate: 5 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 0.9, ease: IOS_EASE, delay: delay + i * 0.06 }}
          >
            {w + " "}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Fade({ children, className = "", delay = 0.9 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, ease: IOS_EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

// counts up in step with the particles settling
export function Count({ to, decimals = 0, suffix = "", bare = false, delay = 0.5 }: { to: number; decimals?: number; suffix?: string; bare?: boolean; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const still = useReducedMotion();
  const write = (v: number) => {
    const s = v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    return (bare ? s.replace(/^0/, "") : s) + suffix; // bare: .361, the way SPSS prints it
  };
  useEffect(() => {
    if (still) return;
    const a = animate(0, to, { duration: 1.7, delay, ease: IOS_EASE, onUpdate: (v) => ref.current && (ref.current.textContent = write(v)) });
    return () => a.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to, still]);
  return <span ref={ref} className="tabular">{write(still ? to : 0)}</span>;
}

export const Head = ({ kicker, title, sub }: { kicker: string; title: string; sub?: ReactNode }) => (
  <div className="absolute left-[72px] right-[72px] top-[30px]">
    {kicker && <Fade delay={0.1} className="text-callout font-semibold text-tint">{kicker}</Fade>}
    <Words className="mt-0.5 text-[36px] font-bold leading-[1.2] tracking-tight" delay={0.15}>{title}</Words>
    {sub && <Fade delay={0.5} className="mt-1 text-[18px] leading-snug text-ink-2">{sub}</Fade>}
  </div>
);
export const Huge = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <motion.div
    className={`text-[150px] font-bold leading-none tracking-[-0.045em] ${className}`}
    initial={{ opacity: 0, scale: 0.8, filter: "blur(18px)" }}
    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
    transition={{ duration: 1, ease: IOS_EASE, delay: 0.2 }}
    style={{ transformOrigin: "0% 60%" }}
  >
    {children}
  </motion.div>
);
