"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, Cpu, MessagesSquare, Network, type LucideIcon } from "lucide-react";
import Widget, { WidgetTitle } from "@/components/Widget";
import { motionTokens } from "@/lib/motion";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// Shortcuts-style widget: four gradient tiles (one per step of how I work);
// tapping a tile shows what the step means and where it happened for real.
const TILES: { icon: LucideIcon; bg: string }[] = [
  { icon: MessagesSquare, bg: "from-teal to-blue" },
  { icon: BarChart3, bg: "from-yellow to-orange" },
  { icon: Network, bg: "from-purple to-indigo" },
  { icon: Cpu, bg: "from-green to-teal" },
];

export default function Process({ index, className = "" }: { index: number; className?: string }) {
  const { t } = useLang();
  const steps = site.process.steps;
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <Widget index={index} label={t(site.process.title)} className={`flex flex-col p-5 ${className}`}>
      <WidgetTitle tint="text-indigo" right={`${active + 1}/${steps.length}`}>
        {t(site.process.title)}
      </WidgetTitle>

      <div className="mt-4 grid flex-1 gap-3 sm:grid-cols-[1.25fr_1fr]">
        <div className="grid grid-cols-2 gap-2.5">
          {steps.map((s, i) => {
            const { icon: Icon, bg } = TILES[i];
            const on = i === active;
            return (
              <motion.button
                key={s.id}
                onClick={() => setActive(i)}
                aria-pressed={on}
                whileTap={{ scale: 0.95 }}
                className={`flex min-h-[84px] flex-col justify-between rounded-tile bg-gradient-to-b p-3 text-left text-white transition-[box-shadow,opacity] ${bg} ${
                  on ? "opacity-100 ring-[3px] ring-ink/80 ring-offset-2 ring-offset-widget" : "opacity-80 hover:opacity-100"
                }`}
              >
                <Icon size={20} strokeWidth={2.2} />
                <span className="text-subhead font-semibold leading-tight">{t(s.name)}</span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step.id}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={motionTokens.snappy}
            className="flex flex-col rounded-tile bg-inset p-4"
          >
            <div className="text-footnote font-semibold text-muted">0{active + 1}</div>
            <div className="mt-0.5 text-title-3 font-bold tracking-tight">{t(step.name)}</div>
            <p className="mt-2 text-subhead leading-snug text-ink-2">{t(step.desc)}</p>
            <p className="mt-auto pt-3 text-footnote font-medium leading-snug text-tint">{t(step.example)}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </Widget>
  );
}
