"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Nav from "@/components/Nav";
import Logo from "@/components/Logo";
import Widget from "@/components/Widget";
import Chip from "@/components/ui/Chip";
import { useLang } from "@/lib/LanguageContext";
import { study, STUDY_COPY } from "@/lib/study";

// Index of defended coursework: one card per course.
export default function StudyIndex() {
  const { t } = useLang();
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-[1100px] px-4 pb-12 md:px-6">
        <h1 className="mt-5 text-hero font-bold">{t(STUDY_COPY.title)}</h1>
        <p className="mt-4 text-title-3 text-ink-2">{t(STUDY_COPY.lead)}</p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {study.map((s, i) => (
            <Widget key={s.slug} index={i} label={t(s.title)}>
              <Link href={`/study/${s.slug}`} className="group flex h-full flex-col p-6 transition-colors hover:bg-fill/10 md:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-subhead font-semibold text-tint">{t(s.course.name)}</span>
                  <span className="tabular text-footnote text-muted">{s.course.code} · {s.year}</span>
                </div>
                <h2 className="mt-3 text-title-1 font-bold tracking-tight">{t(s.title)}</h2>
                <p className="mt-2 text-callout leading-snug text-ink-2">{t(s.summary)}</p>
                <div className="mb-6 mt-6 flex gap-6">
                  {s.stats.slice(0, 3).map((st) => (
                    <div key={st.label.en}>
                      <div className="tabular text-title-2 font-bold leading-none">{st.value}</div>
                      <div className="mt-1 text-caption-1 text-muted">{t(st.label)}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-auto flex items-end justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {s.tools.map((tool) => (
                      <Chip key={tool}>{tool}</Chip>
                    ))}
                  </div>
                  <ChevronRight size={20} aria-hidden className="shrink-0 text-muted/70 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            </Widget>
          ))}
        </div>
      </main>
      <footer className="flex items-center justify-center gap-2 pb-10 text-footnote text-muted">
        <Logo className="text-ink" /> · © {new Date().getFullYear()}
      </footer>
    </>
  );
}
