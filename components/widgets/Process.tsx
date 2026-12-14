"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Workflow } from "lucide-react";
import Widget, { WidgetTitle } from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// interactive process map: click a node to see what that step means and a
// real project where it happened. Connectors animate toward the active node.
export default function Process({ index, className = "" }: { index: number; className?: string }) {
  const { t } = useLang();
  const steps = site.process.steps;
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <Widget index={index} label={t(site.process.title)} className={`flex flex-col p-6 ${className}`}>
      <WidgetTitle icon={<Workflow size={16} className="text-signal" />}>{t(site.process.title)}</WidgetTitle>

      <div className="canvas mt-5 flex-1 rounded-tile bg-inset p-4 md:p-5">
        <ol className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:gap-0">
          {steps.map((s, i) => {
            const on = i === active;
            const passed = i < active;
            return (
              <li key={s.id} className="flex items-center sm:flex-1 sm:last:flex-none">
                <button
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={`w-full rounded-xl border px-3 py-2.5 text-left transition-all duration-300 ease-snap sm:w-auto ${
                    on
                      ? "scale-[1.04] border-signal bg-widget shadow-widget"
                      : "border-line/10 bg-widget/70 hover:border-line/25"
                  }`}
                >
                  <div className={`font-mono text-[10px] ${on || passed ? "text-signal-ink" : "text-muted"}`}>0{i + 1}</div>
                  <div className="whitespace-nowrap text-[14px] font-semibold">{t(s.name)}</div>
                </button>
                {i < steps.length - 1 && (
                  <svg className="mx-1 hidden h-2 flex-1 sm:block" preserveAspectRatio="none" viewBox="0 0 40 8" aria-hidden>
                    <line
                      x1="0" y1="4" x2="40" y2="4"
                      strokeWidth="2" strokeDasharray="4 4"
                      className={i < active ? "animate-dash stroke-signal" : "stroke-line/25"}
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                )}
              </li>
            );
          })}
        </ol>

        <AnimatePresence mode="wait">
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-5 rounded-xl bg-widget/80 p-4"
          >
            <p className="text-[15px] font-medium">{t(step.desc)}</p>
            <p className="mt-2 text-[13px] text-muted">
              <span className="text-signal-ink">↳ </span>
              {t(step.example)}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </Widget>
  );
}
