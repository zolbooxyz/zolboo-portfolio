"use client";

import { useEffect, useState } from "react";
import Widget from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// Calendar widget: red weekday, big date, colour-barred "events"
const BARS = ["bg-blue", "bg-purple"];
const ROWS = ["bg-blue/15", "bg-purple/15"];

export default function Now({ index, className = "" }: { index: number; className?: string }) {
  const { t, lang } = useLang();
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(new Date()), []);
  const weekday = today ? site.now.weekdays[lang][today.getDay()] : "";

  return (
    <Widget index={index} label={t(site.now.title)} className={`flex flex-col p-5 ${className}`}>
      <div className="text-footnote font-semibold uppercase text-red">{weekday || " "}</div>
      <div className="text-numeral font-normal leading-none tracking-tight tabular">{today?.getDate() ?? " "}</div>

      <ul className="mt-4 space-y-1.5">
        {site.now.items.map((it, i) => (
          <li key={i} className={`flex gap-2 rounded-lg py-1.5 pl-1.5 pr-2 ${ROWS[i % ROWS.length]}`}>
            <span className={`w-[3px] shrink-0 rounded-full ${BARS[i % BARS.length]}`} />
            <div className="min-w-0">
              <div className="truncate text-footnote font-semibold leading-tight">{t(it)}</div>
              <div className="truncate text-caption-1 text-ink-2">{t(it.sub)}</div>
            </div>
          </li>
        ))}
        <li className="flex gap-2 rounded-lg bg-green/15 py-1.5 pl-1.5 pr-2">
          <span className="w-[3px] shrink-0 rounded-full bg-green" />
          <div className="min-w-0">
            <div className="truncate text-footnote font-semibold leading-tight">{t(site.now.open)}</div>
            <div className="truncate text-caption-1 text-green">{t(site.now.openSub)}</div>
          </div>
        </li>
      </ul>
    </Widget>
  );
}
