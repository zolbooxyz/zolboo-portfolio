"use client";

import { CalendarDays } from "lucide-react";
import Widget, { WidgetTitle } from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// Calendar "Up Next" / agenda list: red month + year column, colour-barred events
const BARS = ["bg-orange", "bg-purple", "bg-green", "bg-blue"];

export default function Journey({ index, className = "" }: { index: number; className?: string }) {
  const { t } = useLang();
  const items = [...site.journey.items].reverse(); // newest first, like an agenda

  return (
    <Widget id="journey" index={index} label={t(site.journey.title)} className={`flex flex-col p-5 ${className}`}>
      <WidgetTitle tint="text-red" icon={<CalendarDays size={17} strokeWidth={2.4} />} right="2026">
        {t(site.journey.title)}
      </WidgetTitle>

      <ol className="mt-3 grid gap-x-6 sm:grid-cols-2">
        {items.map((it, i) => (
          <li key={it.date} className="flex gap-3 border-t border-line/30 py-3 first:border-t-0 sm:[&:nth-child(2)]:border-t-0">
            <div className="w-[68px] shrink-0">
              <div className="text-caption-1 font-semibold uppercase text-red">{t(it.month)}</div>
              <div className="text-footnote text-muted tabular">{it.date.slice(0, 4)}</div>
            </div>
            <span className={`w-[3px] shrink-0 rounded-full ${BARS[i % BARS.length]}`} />
            <div className="min-w-0">
              <div className="truncate text-subhead font-semibold">{t(it.title)}</div>
              <div className="truncate text-footnote text-ink-2">{t(it.sub)}</div>
            </div>
          </li>
        ))}
      </ol>
    </Widget>
  );
}
