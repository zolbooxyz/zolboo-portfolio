"use client";

import Link from "next/link";
import { ChevronRight, List } from "lucide-react";
import Widget from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// Reminders-style list: tinted list icon + title, big count, ring bullets,
// inset separators, chevron rows that open each case study.
export default function Projects({ index, className = "" }: { index: number; className?: string }) {
  const { t } = useLang();
  const items = site.projects.items;
  return (
    <Widget id="work" index={index} label={t(site.projects.title)} className={`flex flex-col p-5 ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-orange text-white">
            <List size={17} strokeWidth={2.6} />
          </span>
          <div className="mt-2 text-title-3 font-bold text-orange">{t(site.projects.title)}</div>
        </div>
        <div className="text-large-title font-bold leading-none tabular">{items.length}</div>
      </div>

      <ul className="mt-3">
        {items.map((p, i) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`} className="group flex items-center gap-3 rounded-lg py-0.5 transition-colors active:bg-inset">
              <span className="h-[22px] w-[22px] shrink-0 rounded-full border-[2px] border-orange/70 transition-colors group-hover:bg-orange/20" />
              <div className={`flex min-w-0 flex-1 items-center gap-2 py-2.5 ${i ? "border-t border-line/30" : ""}`}>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-callout">{t(p.name)}</div>
                  <div className="truncate text-footnote text-ink-2">
                    {t(p.kind)} · {p.tags.join(", ")}
                  </div>
                </div>
                <ChevronRight size={18} className="shrink-0 text-muted/70 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Widget>
  );
}
