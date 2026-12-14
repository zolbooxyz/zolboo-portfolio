"use client";

import { motion } from "framer-motion";
import { Route } from "lucide-react";
import Widget, { WidgetTitle } from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// timeline drawn on the modelling canvas: nodes hang off one baseline,
// horizontally scrollable on small screens
export default function Journey({ index, className = "" }: { index: number; className?: string }) {
  const { t } = useLang();
  const items = site.journey.items;

  return (
    <Widget id="journey" index={index} label={t(site.journey.title)} className={`flex flex-col p-6 ${className}`}>
      <WidgetTitle icon={<Route size={16} className="text-signal" />}>{t(site.journey.title)}</WidgetTitle>

      <div className="canvas mt-5 flex-1 overflow-x-auto rounded-tile bg-inset">
        <div className="relative min-w-[560px] px-5 pb-6 pt-5">
          <ol className="grid grid-cols-4 gap-3">
            {items.map((it, i) => (
              <motion.li
                key={it.date}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.5 }}
                className="flex flex-col"
              >
                <div className="rounded-xl border border-line/10 bg-widget p-3 shadow-widget">
                  <div className="text-[13px] font-semibold leading-tight">{t(it.title)}</div>
                  <div className="mt-1 text-[11px] leading-snug text-muted">{t(it.sub)}</div>
                </div>
                <div className="mx-auto h-5 w-px bg-line/20" />
              </motion.li>
            ))}
          </ol>

          {/* baseline with a dot + date under each node */}
          <div className="relative grid grid-cols-4 gap-3">
            <div className="absolute left-0 right-0 top-[5px] h-0.5 rounded bg-signal/70" />
            {items.map((it) => (
              <div key={it.date} className="relative flex flex-col items-center">
                <span className="h-3 w-3 rounded-full border-2 border-signal bg-widget" />
                <span className="mt-2 font-mono text-[11px] text-muted">{it.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Widget>
  );
}
