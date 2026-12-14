"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";
import Widget, { WidgetTitle } from "@/components/Widget";
import { motionTokens } from "@/lib/motion";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// Activity-rings widget for the survey: three concentric rings, each a real
// 0–1 proportion (KMO, R², analysis progress), legend in ring colours.
const COLORS = [
  { stroke: "stroke-green", track: "stroke-green/20", text: "text-green" },
  { stroke: "stroke-pink", track: "stroke-pink/20", text: "text-pink" },
  { stroke: "stroke-teal", track: "stroke-teal/20", text: "text-teal" },
];

export default function Insight({ index, className = "" }: { index: number; className?: string }) {
  const { t } = useLang();
  const rings = site.insight.rings;
  const W = 11;

  return (
    <Widget index={index} label={t(site.insight.title)} className={`flex flex-col p-5 ${className}`}>
      <WidgetTitle tint="text-pink" icon={<Activity size={17} strokeWidth={2.4} />} right="n=100">
        {t(site.insight.title)}
      </WidgetTitle>
      <p className="mt-1 text-footnote leading-snug text-ink-2">{t(site.insight.subtitle)}</p>

      <div className="mt-4 flex flex-1 items-center justify-center gap-6">
        <svg viewBox="0 0 120 120" className="h-[150px] w-[150px] shrink-0 -rotate-90">
          {rings.map((r, i) => {
            const R = 52 - i * (W + 2.5);
            const C = 2 * Math.PI * R;
            return (
              <g key={r.key}>
                <circle cx="60" cy="60" r={R} fill="none" strokeWidth={W} className={COLORS[i].track} />
                <motion.circle
                  cx="60" cy="60" r={R} fill="none" strokeWidth={W} strokeLinecap="round"
                  className={COLORS[i].stroke}
                  strokeDasharray={C}
                  initial={{ strokeDashoffset: C }}
                  whileInView={{ strokeDashoffset: C * (1 - r.value) }}
                  viewport={{ once: true }}
                  transition={{ ...motionTokens.reveal, delay: 0.25 + i * 0.12 }}
                />
              </g>
            );
          })}
        </svg>
        <dl className="space-y-2.5">
          {rings.map((r, i) => (
            <div key={r.key}>
              <dt className={`text-footnote font-semibold ${COLORS[i].text}`}>{t(r.label)}</dt>
              <dd className="text-title-1 font-semibold leading-none tracking-tight tabular">{r.shown}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Widget>
  );
}
