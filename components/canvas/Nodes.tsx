"use client";

import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { BarChart3, ChevronRight, Cpu, MessagesSquare, Network, Plus, X } from "lucide-react";
import Widget from "@/components/Widget";
import AppIcon, { type Tone } from "@/components/AppIcon";
import Chip from "@/components/ui/Chip";
import { useCanvas } from "@/components/canvas/CanvasContext";
import { EVENTS, LANES, LANE_HEADER, NODES, WORLD, type NodeId } from "@/lib/canvas";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";
import { getWork } from "@/lib/work";

type Vars = CSSProperties & Record<`--${string}`, string>;

// Positions a node in world space at lg:, plain block in the mobile flow.
// Highlights when it's on the visitor's route or the tour's current stop.
export function Node({ id, children, className = "" }: { id: NodeId; children: ReactNode; className?: string }) {
  const r = NODES[id];
  const { route, focus } = useCanvas();
  const ring = focus === id ? "ring-4 ring-tint" : route.includes(id) ? "ring-2 ring-tint/40" : "";
  const style: Vars = { "--x": `${r.x}px`, "--y": `${r.y}px`, "--w": `${r.w}px`, "--h": `${r.h}px` };
  return (
    <div
      id={`n-${id}`}
      data-node={id}
      style={style}
      className={`relative scroll-mt-24 rounded-widget transition-shadow duration-500 ease-ios lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:h-[var(--h)] lg:w-[var(--w)] ${ring} ${className}`}
    >
      {children}
    </div>
  );
}

// Lane band (lg only): hairline separator + vertical title column.
export function LaneBands() {
  const { t } = useLang();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-hidden rounded-widget border-2 border-line/50 lg:block">
      {LANES.map((l, i) => (
        <div
          key={l.id}
          className={`absolute left-0 flex ${i ? "border-t-2 border-line/50" : ""} ${i % 2 ? "bg-fill/[0.04]" : ""}`}
          style={{ top: l.y, height: l.h, width: WORLD.w }}
        >
          <div className="grid h-full place-items-center border-r-2 border-line/50" style={{ width: LANE_HEADER }}>
            <span className="rotate-180 text-title-3 font-semibold tracking-wide text-muted [writing-mode:vertical-rl]">
              {String(i + 1).padStart(2, "0")} · {t(l.label)}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

// Mobile-flow lane heading (hidden on the canvas, where the band shows it)
export function LaneHeading({ index }: { index: number }) {
  const { t } = useLang();
  return (
    <h2 className="mb-3 mt-10 flex items-baseline gap-2 text-title-2 font-bold tracking-tight first:mt-2 lg:hidden">
      <span className="tabular text-subhead font-semibold text-muted">{String(index + 1).padStart(2, "0")}</span>
      {t(LANES[index].label)}
    </h2>
  );
}

// BPMN events + gateways (canvas only)
export function Events() {
  const { t } = useLang();
  const place = (id: NodeId): CSSProperties => {
    const r = NODES[id];
    return { left: r.x, top: r.y, width: r.w, height: r.h };
  };
  const label = "absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap text-footnote font-medium text-muted";
  return (
    <div aria-hidden className="hidden lg:block">
      <div className="absolute grid place-items-center rounded-full border-2 border-green bg-widget" style={place("start")}>
        <span className={label}>{t(EVENTS.start)}</span>
      </div>
      {(["gateway", "merge"] as const).map((g) => (
        <div key={g} className="absolute grid place-items-center" style={place(g)}>
          <span className="absolute inset-[12px] rotate-45 rounded-md border-2 border-orange bg-widget" />
          <X size={22} strokeWidth={2.6} className="relative text-orange" />
          {g === "gateway" && <span className={label}>{t(EVENTS.gateway)}</span>}
        </div>
      ))}
      <div className="absolute grid place-items-center rounded-full border-[5px] border-red bg-widget" style={place("end")}>
        <span className={label}>{t(EVENTS.end)}</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- tasks
const STEP_ICON: { icon: typeof MessagesSquare; tone: Tone }[] = [
  { icon: MessagesSquare, tone: "blue" },
  { icon: BarChart3, tone: "orange" },
  { icon: Network, tone: "purple" },
  { icon: Cpu, tone: "green" },
];

// BPMN task: one step of how I work, with where it really happened
export function StepNode({ i, index }: { i: number; index: number }) {
  const { t, lang } = useLang();
  const s = site.process.steps[i];
  const { icon, tone } = STEP_ICON[i];
  return (
    <Widget index={index} label={t(s.name)} className="flex h-full flex-col p-6">
      <div className="flex items-center justify-between">
        <AppIcon icon={icon} tone={tone} size={44} />
        <span className="tabular text-footnote font-semibold text-muted">{String(i + 1).padStart(2, "0")}</span>
      </div>
      <h3 className="mt-5 text-title-2 font-bold tracking-tight">{t(s.name)}</h3>
      <p className="mt-1.5 text-callout leading-snug text-ink-2">{t(s.desc)}</p>
      {"example" in s && (
        <div className="mt-auto rounded-tile bg-inset px-3.5 py-3 max-lg:mt-5">
          <div className="text-caption-1 font-medium text-muted">{lang === "mn" ? "Бодит жишээ" : "For real"}</div>
          <div className="mt-0.5 text-subhead leading-snug">{t(s.example)}</div>
        </div>
      )}
    </Widget>
  );
}

// BPMN collapsed sub-process ([+] marker): a project you can open
export function ProjectNode({ slug, index }: { slug: "survey" | "clinic" | "uae"; index: number }) {
  const { t } = useLang();
  const w = getWork(slug)!;
  const p = site.projects.items.find((it) => it.slug === slug)!;
  return (
    <Widget index={index} label={t(p.name)} className="h-full">
      <Link href={`/work/${slug}`} className="group flex h-full flex-col p-5 pb-7 transition-colors hover:bg-fill/[0.06]">
        <div className="flex items-center justify-between gap-3">
          <span className="text-subhead font-semibold text-orange">{t(p.kind)}</span>
          <ChevronRight size={20} aria-hidden className="text-muted/70 transition-transform group-hover:translate-x-0.5" />
        </div>
        <h3 className="mt-0.5 text-title-3 font-bold tracking-tight">{t(p.name)}</h3>
        <div className="mt-3 flex gap-6">
          {w.stats.slice(0, 3).map((s) => (
            <div key={s.label.en}>
              <div className="tabular text-title-2 font-bold leading-none">{s.value}</div>
              <div className="mt-1 text-caption-1 text-muted">{t(s.label)}</div>
            </div>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
          {p.tags.map((tag) => (
            <Chip key={tag}>{tag}</Chip>
          ))}
        </div>
        <span
          aria-hidden
          className="absolute bottom-2 left-1/2 grid h-[18px] w-[18px] -translate-x-1/2 place-items-center rounded-[4px] border border-line text-muted"
        >
          <Plus size={12} strokeWidth={2.4} />
        </span>
      </Link>
    </Widget>
  );
}
