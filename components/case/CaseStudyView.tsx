"use client";

import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, Circle, Flame, Gauge, Sigma, Target, type LucideIcon } from "lucide-react";
import Nav from "@/components/Nav";
import Widget, { WidgetTitle } from "@/components/Widget";
import Logo from "@/components/Logo";
import Pipeline from "@/components/case/Pipeline";
import Flow from "@/components/case/Flow";
import Sitemap from "@/components/case/Sitemap";
import { useLang } from "@/lib/LanguageContext";
import { work, type CaseStudy, type DiagramKind } from "@/lib/work";

const DIAGRAMS: Record<DiagramKind, () => JSX.Element> = { pipeline: Pipeline, flow: Flow, sitemap: Sitemap };

// Health "Summary" card colours, cycled per KPI
const KPI: { icon: LucideIcon; text: string }[] = [
  { icon: Flame, text: "text-pink" },
  { icon: Gauge, text: "text-orange" },
  { icon: Target, text: "text-green" },
  { icon: Sigma, text: "text-blue" },
];

const UI = {
  back: { mn: "Бүх ажил", en: "All work" },
  about: { mn: "Төслийн тухай", en: "About this project" },
  role: { mn: "Үүрэг", en: "Role" },
  year: { mn: "Он", en: "Year" },
  status: { mn: "Төлөв", en: "Status" },
  tools: { mn: "Хэрэгсэл", en: "Tools" },
  summary: { mn: "Хураангуй", en: "Summary" },
  outcome: { mn: "Үр дүн", en: "Outcome" },
  next: { mn: "Дараагийн алхам", en: "Next steps" },
  nextCase: { mn: "Дараагийн ажил", en: "Next project" },
};

// Case study in iOS idiom: large title on the page background, Settings-style
// grouped list for facts, Health summary cards for numbers, widgets for story.
export default function CaseStudyView({ study }: { study: CaseStudy }) {
  const { t } = useLang();
  const Diagram = DIAGRAMS[study.diagram.kind];
  const nextStudy = work[(work.findIndex((w) => w.slug === study.slug) + 1) % work.length];

  const rows: [{ mn: string; en: string }, string][] = [
    [UI.role, t(study.role)],
    [UI.year, study.year],
    [UI.status, t(study.status)],
  ];

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-[1100px] px-4 pb-12 md:px-6">
        <Link href="/#work" className="-ml-1 flex w-fit items-center text-[17px] text-tint">
          <ChevronLeft size={24} strokeWidth={2.4} /> {t(UI.back)}
        </Link>

        {/* large title */}
        <header className="mt-5 grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-end">
          <div>
            <div className="text-[15px] font-semibold text-tint">{t(study.kind)}</div>
            <h1 className="mt-2 text-[clamp(2.3rem,5vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.022em]">{t(study.title)}</h1>
            <p className="mt-5 text-[19px] leading-[1.45] text-ink-2">{t(study.summary)}</p>
          </div>

          {/* Settings-style grouped list */}
          <div>
            <div className="label mb-1.5 pl-4">{t(UI.about)}</div>
            <div className="overflow-hidden rounded-tile bg-widget shadow-widget">
              {rows.map(([k, v], i) => (
                <div key={k.en} className="flex items-baseline justify-between gap-4 pl-4">
                  <div className={`flex w-full items-baseline justify-between gap-4 py-3 pr-4 ${i ? "border-t border-line/30" : ""}`}>
                    <span className="text-[15px]">{t(k)}</span>
                    <span className="text-right text-[15px] text-ink-2">{v}</span>
                  </div>
                </div>
              ))}
              <div className="pl-4">
                <div className="border-t border-line/30 py-3 pr-4">
                  <div className="text-[15px]">{t(UI.tools)}</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {study.tools.map((tool) => (
                      <span key={tool} className="rounded-full bg-fill/20 px-2.5 py-0.5 text-[13px] text-ink-2">{tool}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Health summary cards */}
        <h2 className="mb-3 mt-12 text-[22px] font-bold tracking-tight">{t(UI.summary)}</h2>
        <div className={`grid grid-cols-2 gap-3 ${study.stats.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
          {study.stats.map((s, i) => {
            const { icon: Icon, text } = KPI[i % KPI.length];
            return (
              <Widget key={s.label.en} index={i} className="p-4">
                <div className={`flex items-center gap-1.5 text-[15px] font-semibold ${text}`}>
                  <Icon size={16} strokeWidth={2.6} /> <span className="block truncate first-letter:uppercase">{t(s.label)}</span>
                </div>
                <div className="mt-5 text-[34px] font-bold leading-none tracking-tight tabular">{s.value}</div>
              </Widget>
            );
          })}
        </div>

        {/* interactive model */}
        <Widget index={4} className="mt-4 p-5">
          <WidgetTitle tint="text-indigo" right={<span className="hidden sm:inline">{t(study.diagram.hint)}</span>}>
            {t(study.diagram.title)}
          </WidgetTitle>
          <div className="canvas mt-4 rounded-tile bg-inset p-4 md:p-6">
            <Diagram />
          </div>
          <p className="mt-3 text-[13px] text-muted sm:hidden">{t(study.diagram.hint)}</p>
        </Widget>

        {/* story */}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {study.sections.map((sec, i) => (
            <Widget key={sec.id} index={5 + i} className={`p-6 md:p-7 ${study.sections.length === 3 && i === 2 ? "md:col-span-2" : ""}`}>
              <h2 className="text-[22px] font-bold tracking-tight">{t(sec.heading)}</h2>
              <div className="mt-3 space-y-3 text-[17px] leading-[1.5] text-ink-2">
                {sec.body.map((p, k) => <p key={k}>{t(p)}</p>)}
              </div>
            </Widget>
          ))}

          <Widget index={8} className="p-6 md:p-7">
            <h2 className="text-[22px] font-bold tracking-tight">{t(UI.outcome)}</h2>
            <ul className="mt-4 space-y-3">
              {study.outcome.map((o) => (
                <li key={o.en} className="flex gap-3 text-[16px] leading-snug">
                  <span className="mt-0.5 grid h-[20px] w-[20px] shrink-0 place-items-center rounded-full bg-green text-white">
                    <Check size={13} strokeWidth={3.4} />
                  </span>
                  {t(o)}
                </li>
              ))}
            </ul>
          </Widget>
          <Widget index={9} className="p-6 md:p-7">
            <h2 className="text-[22px] font-bold tracking-tight">{t(UI.next)}</h2>
            <ul className="mt-4 space-y-3">
              {study.next.map((o) => (
                <li key={o.en} className="flex gap-3 text-[16px] leading-snug text-ink-2">
                  <Circle size={20} strokeWidth={2} className="mt-0.5 shrink-0 text-muted/60" />
                  {t(o)}
                </li>
              ))}
            </ul>
          </Widget>
        </div>

        {/* next project — grouped row with chevron */}
        <Link
          href={`/work/${nextStudy.slug}`}
          className="group mt-4 flex items-center justify-between rounded-tile bg-widget px-5 py-4 shadow-widget transition-transform active:scale-[0.99]"
        >
          <div>
            <div className="label">{t(UI.nextCase)}</div>
            <div className="text-[17px] font-semibold">{t(nextStudy.title)}</div>
          </div>
          <ChevronRight size={20} className="text-muted/70 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </main>
      <footer className="flex items-center justify-center gap-2 pb-10 text-[13px] text-muted">
        <Logo className="text-ink" /> · © {new Date().getFullYear()}
      </footer>
    </>
  );
}
