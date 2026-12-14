"use client";

import { motion } from "framer-motion";
import { BarChart3 } from "lucide-react";
import Widget, { WidgetTitle } from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// SPSS project at a glance: verified stats + an R² ring that fills on view
export default function Insight({ index, className = "" }: { index: number; className?: string }) {
  const { t } = useLang();
  const { r2 } = site.insight;
  const R = 42;
  const C = 2 * Math.PI * R;

  return (
    <Widget index={index} label={t(site.insight.title)} className={`flex flex-col p-6 ${className}`}>
      <WidgetTitle icon={<BarChart3 size={16} className="text-signal" />}>{t(site.insight.title)}</WidgetTitle>
      <p className="mt-2 text-[13px] leading-snug text-muted">{t(site.insight.subtitle)}</p>

      <div className="mt-5 flex items-center gap-5">
        <div className="relative h-28 w-28 shrink-0">
          <svg viewBox="0 0 100 100" className="-rotate-90">
            <circle cx="50" cy="50" r={R} fill="none" strokeWidth="9" className="stroke-inset" />
            <motion.circle
              cx="50" cy="50" r={R} fill="none" strokeWidth="9" strokeLinecap="round"
              className="stroke-signal"
              strokeDasharray={C}
              initial={{ strokeDashoffset: C }}
              whileInView={{ strokeDashoffset: C * (1 - r2) }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <div className="font-mono text-xl font-semibold">.{String(Math.round(r2 * 1000))}</div>
              <div className="text-[10px] text-muted">R²</div>
            </div>
          </div>
        </div>
        <div className="text-[13px] leading-snug text-ink-2">{t(site.insight.r2Label)}</div>
      </div>

      <div className="mt-auto grid grid-cols-3 gap-2 pt-5">
        {site.insight.stats.map((s) => (
          <div key={s.value + s.label.en} className="rounded-xl bg-inset px-2 py-2.5 text-center">
            <div className="font-mono text-lg font-semibold">{s.value}</div>
            <div className="text-[11px] text-muted">{t(s.label)}</div>
          </div>
        ))}
      </div>
    </Widget>
  );
}
