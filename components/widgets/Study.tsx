"use client";

import Link from "next/link";
import { ChevronRight, GraduationCap } from "lucide-react";
import Widget, { WidgetTitle } from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { study, STUDY_COPY } from "@/lib/study";

const ALL = { mn: "Бүгдийг үзэх", en: "See all" };

// Home card for coursework: the latest entries, with a link to /study.
export default function Study({ index, className = "" }: { index: number; className?: string }) {
  const { t } = useLang();
  return (
    <Widget index={index} label={t(STUDY_COPY.title)} className={`flex flex-col p-5 ${className}`}>
      <WidgetTitle
        tint="text-indigo"
        icon={<GraduationCap size={18} strokeWidth={2.4} />}
        right={<Link href="/study" className="font-medium text-tint">{t(ALL)}</Link>}
      >
        {t(STUDY_COPY.title)}
      </WidgetTitle>
      <ul className="mt-3 grid flex-1 gap-3">
        {study.slice(0, 2).map((s) => (
          <li key={s.slug}>
            <Link href={`/study/${s.slug}`} className="press-row group flex h-full items-center gap-3 rounded-tile bg-inset px-4 py-3">
              <div className="min-w-0 flex-1">
                <div className="text-footnote text-muted">{t(s.course.name)} · {s.course.code}</div>
                <div className="mt-0.5 text-title-3 font-bold leading-snug tracking-tight">{t(s.title)}</div>
                <div className="mt-1 text-footnote text-ink-2">{t(s.kind)}</div>
              </div>
              <ChevronRight size={20} aria-hidden className="shrink-0 text-muted/70 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </Widget>
  );
}
