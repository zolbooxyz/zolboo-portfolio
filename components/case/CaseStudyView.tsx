"use client";

import Link from "next/link";
import { Check, ChevronLeft, Circle, Flame, Gauge, Sigma, Target, type LucideIcon } from "lucide-react";
import Nav from "@/components/Nav";
import Widget, { WidgetTitle } from "@/components/Widget";
import Logo from "@/components/Logo";
import Chip from "@/components/ui/Chip";
import GroupedList, { ListRow } from "@/components/ui/GroupedList";
import SectionHeading from "@/components/ui/SectionHeading";
import StatCard from "@/components/ui/StatCard";
import Pipeline from "@/components/case/Pipeline";
import Flow from "@/components/case/Flow";
import Sitemap from "@/components/case/Sitemap";
import RiskMatrix from "@/components/study/RiskMatrix";
import Button from "@/components/ui/Button";
import SurveyStory from "@/components/case/SurveyStory";
import ClinicSim from "@/components/case/ClinicSim";
import { useLang } from "@/lib/LanguageContext";
import { study as coursework } from "@/lib/study";
import { work, type CaseStudy, type DiagramKind } from "@/lib/work";

const DIAGRAMS: Record<DiagramKind, () => JSX.Element> = { pipeline: Pipeline, flow: Flow, sitemap: Sitemap, matrix: RiskMatrix };

// Health "Summary" card colours, cycled per KPI
const KPI: { icon: LucideIcon; text: string }[] = [
  { icon: Flame, text: "text-pink" },
  { icon: Gauge, text: "text-orange" },
  { icon: Target, text: "text-green" },
  { icon: Sigma, text: "text-blue" },
];

const UI = {
  back: { mn: "Бүх ажил", en: "All work" },
  backStudy: { mn: "Хичээлийн ажлууд", en: "Coursework" },
  course: { mn: "Хичээл", en: "Course" },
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
  // coursework lives under /study, client and personal projects under /work
  const base = study.course ? "/study" : "/work";
  const list: CaseStudy[] = study.course ? coursework : work;
  const nextStudy = list[(list.findIndex((w) => w.slug === study.slug) + 1) % list.length];

  const rows: [{ mn: string; en: string }, string][] = [
    ...(study.course ? ([[UI.course, `${t(study.course.name)} · ${study.course.code}`]] as [typeof UI.course, string][]) : []),
    [UI.role, t(study.role)],
    [UI.year, study.year],
    [UI.status, t(study.status)],
  ];

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-[1100px] px-4 pb-12 md:px-6">
        <Link href={study.course ? "/study" : "/#work"} className="-ml-1 flex w-fit items-center text-body text-tint">
          <ChevronLeft size={24} strokeWidth={2.4} /> {t(study.course ? UI.backStudy : UI.back)}
        </Link>

        {/* large title */}
        <header className="mt-5 grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-end">
          <div>
            <div className="text-subhead font-semibold text-tint">{t(study.kind)}</div>
            <h1 className="mt-2 text-hero font-bold">{t(study.title)}</h1>
            <p className="mt-5 text-title-3 leading-[1.45] text-ink-2">{t(study.summary)}</p>
            {study.links && (
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                {study.links.map((l, i) => (
                  <Button key={l.href} href={l.href} variant={i ? "plain" : "filled"}>
                    {t(l.label)}
                  </Button>
                ))}
              </div>
            )}
          </div>

          {/* Settings-style grouped list */}
          <GroupedList header={t(UI.about)}>
            {rows.map(([k, v]) => (
              <ListRow key={k.en} label={t(k)} value={v} />
            ))}
            <ListRow label={t(UI.tools)}>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {study.tools.map((tool) => (
                  <Chip key={tool}>{tool}</Chip>
                ))}
              </div>
            </ListRow>
          </GroupedList>
        </header>

        {/* Health summary cards */}
        <SectionHeading className="mb-3 mt-12">{t(UI.summary)}</SectionHeading>
        <div className={`grid grid-cols-2 gap-3 ${study.stats.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
          {study.stats.map((s, i) => {
            const { icon, text } = KPI[i % KPI.length];
            return <StatCard key={s.label.en} index={i} icon={icon} tint={text} label={t(s.label)} value={s.value} />;
          })}
        </div>

        {/* scrollytelling data story (survey only) */}
        {study.slug === "bam700" && <SurveyStory />}
        {study.slug === "clinic" && <ClinicSim />}

        {/* interactive model */}
        <Widget index={4} className="mt-4 p-5">
          <WidgetTitle tint="text-indigo" right={<span className="hidden sm:inline">{t(study.diagram.hint)}</span>}>
            {t(study.diagram.title)}
          </WidgetTitle>
          <div className="canvas mt-4 rounded-tile bg-inset p-4 md:p-6">
            <Diagram />
          </div>
          <p className="mt-3 text-footnote text-muted sm:hidden">{t(study.diagram.hint)}</p>
        </Widget>

        {/* story */}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {study.sections.map((sec, i) => (
            <Widget key={sec.id} index={5 + i} className={`p-6 md:p-7 ${study.sections.length === 3 && i === 2 ? "md:col-span-2" : ""}`}>
              <SectionHeading>{t(sec.heading)}</SectionHeading>
              <div className="mt-3 space-y-3 text-body leading-[1.5] text-ink-2">
                {sec.body.map((p, k) => <p key={k}>{t(p)}</p>)}
              </div>
            </Widget>
          ))}

          <Widget index={8} className={`p-6 md:p-7 ${study.next.length ? "" : "md:col-span-2"}`}>
            <SectionHeading>{t(UI.outcome)}</SectionHeading>
            <ul className="mt-4 space-y-3">
              {study.outcome.map((o) => (
                <li key={o.en} className="flex gap-3 text-callout leading-snug">
                  <span className="mt-0.5 grid h-[20px] w-[20px] shrink-0 place-items-center rounded-full bg-green text-white">
                    <Check size={13} strokeWidth={3.4} />
                  </span>
                  {t(o)}
                </li>
              ))}
            </ul>
          </Widget>
          {study.next.length > 0 && <Widget index={9} className="p-6 md:p-7">
            <SectionHeading>{t(UI.next)}</SectionHeading>
            <ul className="mt-4 space-y-3">
              {study.next.map((o) => (
                <li key={o.en} className="flex gap-3 text-callout leading-snug text-ink-2">
                  <Circle size={20} strokeWidth={2} className="mt-0.5 shrink-0 text-muted/60" />
                  {t(o)}
                </li>
              ))}
            </ul>
          </Widget>}
        </div>

        {/* next project — grouped row with chevron */}
        <GroupedList className="mt-4">
          <ListRow href={`${base}/${nextStudy.slug}`}>
            <div className="label">{t(UI.nextCase)}</div>
            <div className="text-body font-semibold">{t(nextStudy.title)}</div>
          </ListRow>
        </GroupedList>
      </main>
      <footer className="flex items-center justify-center gap-2 pb-10 text-footnote text-muted">
        <Logo className="text-ink" /> · © {new Date().getFullYear()}
      </footer>
    </>
  );
}
