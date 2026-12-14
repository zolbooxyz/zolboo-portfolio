"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, CircleDashed } from "lucide-react";
import Nav from "@/components/Nav";
import Widget, { WidgetTitle } from "@/components/Widget";
import Logo from "@/components/Logo";
import Pipeline from "@/components/case/Pipeline";
import Flow from "@/components/case/Flow";
import Sitemap from "@/components/case/Sitemap";
import { useLang } from "@/lib/LanguageContext";
import { work, type CaseStudy, type DiagramKind } from "@/lib/work";

const DIAGRAMS: Record<DiagramKind, () => JSX.Element> = { pipeline: Pipeline, flow: Flow, sitemap: Sitemap };

const UI = {
  back: { mn: "Бүх ажил", en: "All work" },
  role: { mn: "Үүрэг", en: "Role" },
  year: { mn: "Он", en: "Year" },
  status: { mn: "Төлөв", en: "Status" },
  tools: { mn: "Хэрэгсэл", en: "Tools" },
  outcome: { mn: "Үр дүн", en: "Outcome" },
  next: { mn: "Дараагийн алхам", en: "Next steps" },
  nextCase: { mn: "Дараагийн ажил", en: "Next project" },
};

// Case study page as a bento: header + KPI row, interactive model, story widgets.
export default function CaseStudyView({ study }: { study: CaseStudy }) {
  const { t } = useLang();
  const Diagram = DIAGRAMS[study.diagram.kind];
  const nextStudy = work[(work.findIndex((w) => w.slug === study.slug) + 1) % work.length];

  return (
    <>
      <Nav />
      <main className="mx-auto grid max-w-[1200px] grid-cols-1 gap-4 px-4 pb-10 md:grid-cols-4 md:px-6">
        {/* header */}
        <Widget index={0} className="flex flex-col p-7 md:col-span-3 md:p-9">
          <Link href="/#work" className="flex w-fit items-center gap-1.5 text-[13px] font-medium text-ink-2 transition-colors hover:text-signal-ink">
            <ArrowLeft size={15} /> {t(UI.back)}
          </Link>
          <div className="mt-6 text-[13px] font-semibold text-signal-ink">{t(study.kind)}</div>
          <h1 className="mt-2 text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.03em]">{t(study.title)}</h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink/85">{t(study.summary)}</p>
        </Widget>

        {/* meta */}
        <Widget index={1} className="flex flex-col gap-4 p-6">
          {[
            [UI.role, t(study.role)],
            [UI.year, study.year],
            [UI.status, t(study.status)],
          ].map(([k, v]) => (
            <div key={(k as { en: string }).en}>
              <div className="label">{t(k as { mn: string; en: string })}</div>
              <div className="mt-1 text-[14px] font-medium">{v as string}</div>
            </div>
          ))}
          <div>
            <div className="label">{t(UI.tools)}</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {study.tools.map((tool) => (
                <span key={tool} className="rounded-md bg-inset px-2 py-0.5 text-[12px] font-medium text-ink-2">{tool}</span>
              ))}
            </div>
          </div>
        </Widget>

        {/* KPI tiles */}
        <div className={`grid grid-cols-2 gap-4 md:col-span-4 ${study.stats.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
          {study.stats.map((s, i) => (
            <Widget key={s.label.en} index={2 + i} className="p-6">
              <div className="font-mono text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-none tracking-tight">{s.value}</div>
              <div className="mt-2 text-[13px] text-muted">{t(s.label)}</div>
            </Widget>
          ))}
        </div>

        {/* interactive model */}
        <Widget index={3} className="p-6 md:col-span-4">
          <WidgetTitle right={<span className="hidden text-[12px] text-muted sm:block">{t(study.diagram.hint)}</span>}>
            <span className="h-2 w-2 animate-blink rounded-full bg-signal" />
            {t(study.diagram.title)}
          </WidgetTitle>
          <div className="canvas mt-5 rounded-tile bg-inset p-4 md:p-6">
            <Diagram />
          </div>
          <p className="mt-3 text-[12px] text-muted sm:hidden">{t(study.diagram.hint)}</p>
        </Widget>

        {/* story */}
        {study.sections.map((sec, i) => (
          <Widget key={sec.id} index={4 + i} className={`p-7 ${i === 0 ? "md:col-span-2" : i === 1 && study.sections.length === 3 ? "md:col-span-2 md:row-span-2" : "md:col-span-2"}`}>
            <div className="label">0{i + 1}</div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">{t(sec.heading)}</h2>
            <div className="mt-4 space-y-3 text-[16px] leading-relaxed text-ink/85">
              {sec.body.map((p, k) => <p key={k}>{t(p)}</p>)}
            </div>
          </Widget>
        ))}

        <Widget index={7} className="p-7 md:col-span-2">
          <h2 className="text-lg font-bold">{t(UI.outcome)}</h2>
          <ul className="mt-4 space-y-2.5">
            {study.outcome.map((o) => (
              <li key={o.en} className="flex gap-2.5 text-[15px]">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-positive" /> {t(o)}
              </li>
            ))}
          </ul>
        </Widget>
        <Widget index={8} className="p-7 md:col-span-2">
          <h2 className="text-lg font-bold">{t(UI.next)}</h2>
          <ul className="mt-4 space-y-2.5">
            {study.next.map((o) => (
              <li key={o.en} className="flex gap-2.5 text-[15px] text-ink-2">
                <CircleDashed size={18} className="mt-0.5 shrink-0 text-muted" /> {t(o)}
              </li>
            ))}
          </ul>
        </Widget>

        {/* next project */}
        <Link href={`/work/${nextStudy.slug}`} className="group md:col-span-4">
          <Widget index={9} className="flex items-center justify-between p-7 transition-colors group-hover:border-signal/40">
            <div>
              <div className="label">{t(UI.nextCase)}</div>
              <div className="mt-1 text-xl font-bold tracking-tight transition-colors group-hover:text-signal-ink">{t(nextStudy.title)}</div>
            </div>
            <ArrowRight className="transition-transform group-hover:translate-x-1" />
          </Widget>
        </Link>
      </main>
      <footer className="flex items-center justify-center gap-2 pb-10 text-[13px] text-muted">
        <Logo className="text-ink" /> · © {new Date().getFullYear()}
      </footer>
    </>
  );
}
