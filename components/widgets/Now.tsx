"use client";

import { useEffect, useState } from "react";
import Widget from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// calendar-style "what I'm on right now" widget; date is the visitor's today
export default function Now({ index, className = "" }: { index: number; className?: string }) {
  const { t, lang } = useLang();
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(new Date()), []);

  const weekday = today ? site.now.weekdays[lang][today.getDay()] : "";

  return (
    <Widget index={index} label={t(site.now.title)} className={`flex flex-col p-6 ${className}`}>
      <div className="text-[12px] font-semibold uppercase tracking-wide text-signal-ink">{weekday || " "}</div>
      <div className="text-5xl font-light leading-none tracking-tight">{today?.getDate() ?? " "}</div>

      <ul className="mt-5 space-y-3">
        {site.now.items.map((it, i) => (
          <li key={i} className="border-l-2 border-line/20 pl-3">
            <div className="text-[14px] font-medium leading-snug">{t(it)}</div>
            <div className="text-[12px] text-muted">{t(it.sub)}</div>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-4">
        <div className="rounded-xl border-l-2 border-positive bg-positive/15 px-3 py-2">
          <div className="text-[14px] font-semibold">{t(site.now.open)}</div>
          <div className="text-[12px] text-positive">{t(site.now.openSub)}</div>
        </div>
      </div>
    </Widget>
  );
}
