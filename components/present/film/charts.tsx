"use client";

import type { ReactNode } from "react";
import type { Bar } from "@/lib/defense";
import type { Label } from "./beats";
import { beam, C, type Group, type RGB } from "./formations";
import { Count, Fade } from "./type";

// Axis charts built from particles. Same data and chart type as the SPSS output.
export type Chart = { groups: Group[]; labels: Label[] };
const mix = (a: RGB, k: number): RGB => [a[0] * k, a[1] * k, a[2] * k];
const GRID = mix(C.gray, 0.8);
const D = 0.5; // particles per unit of grid line
const tick = (t: string | number) => <span className="text-footnote tabular text-muted">{t}</span>;

type Common = { data: Bar[]; max: number; ticks: number[]; fmt?: (t: number) => string; decimals?: number; suffix?: string; col?: RGB; lit?: number; litCol?: RGB; notes?: string[] };
const tone = (o: Common, i: number) => (i < (o.lit ?? 1) ? o.litCol ?? C.blue : mix(o.col ?? C.blue, 0.62));

// horizontal bars, for long category names
export function rows(o: Common & { x?: number; top?: number; step: number; len?: number; labelW?: number }): Chart {
  const { x = -4.4, top = 3.7, step, len = 8.4, labelW = 345 } = o;
  const h = step * 0.6;
  const bottom = top - (o.data.length - 1) * step - step * 0.6;
  const y = (i: number) => top - i * step;
  return {
    groups: [
      ...o.data.map((d, i): Group => ({ at: beam(x, x + (d.value / o.max) * len, y(i) - h / 2, y(i) + h / 2), w: (d.value / o.max) * len * h * 5 + 0.2, col: tone(o, i), size: 0.8 })),
      ...o.ticks.map((t): Group => ({ at: beam(x + (t / o.max) * len, x + (t / o.max) * len + 0.02, bottom, top + step * 0.5, 0.02), w: (top - bottom) * D, col: GRID, size: 0.5 })),
    ],
    labels: [
      ...o.data.flatMap((d, i): Label[] => [
        { at: [x - 0.25, y(i), 0], align: "right", w: labelW, node: <span className={`text-body leading-none ${i < (o.lit ?? 1) ? "font-semibold" : "text-ink-2"}`}>{d.label}</span> },
        { at: [x + (d.value / o.max) * len + 0.2, y(i), 0], align: "left", node: <span className="whitespace-nowrap text-body font-semibold"><Count to={d.value} decimals={o.decimals} suffix={o.suffix ?? "%"} />{o.notes && <span className="ml-2 text-subhead font-normal text-muted tabular">({o.notes[i]})</span>}</span> },
      ]),
      ...o.ticks.map((t): Label => ({ at: [x + (t / o.max) * len, bottom - 0.12, 0], node: tick(o.fmt ? o.fmt(t) : t) })),
    ],
  };
}

// vertical columns
export function cols(o: Common & { x0: number; x1: number; y0?: number; height?: number; labelW?: number; fill?: number; big?: boolean }): Chart {
  const { x0, x1, y0 = -3.2, height = 6.6, fill = 0.62 } = o;
  const slot = (x1 - x0) / o.data.length;
  const x = (i: number) => x0 + slot * (i + 0.5);
  const y = (v: number) => y0 + (v / o.max) * height;
  const w = slot * fill;
  return {
    groups: [
      ...o.data.map((d, i): Group => ({ at: beam(x(i) - w / 2, x(i) + w / 2, y0, y(d.value)), w: (y(d.value) - y0) * w * 5 + 0.2, col: tone(o, i), size: 0.85 })),
      ...o.ticks.map((t): Group => ({ at: beam(x0, x1, y(t), y(t) + 0.02, 0.02), w: (x1 - x0) * D, col: GRID, size: 0.5 })),
    ],
    labels: [
      ...o.data.flatMap((d, i): Label[] => [
        { at: [x(i), y(d.value) + (o.big ? 0.9 : 0.62), 0], node: <span className={`whitespace-nowrap font-bold leading-none ${o.big ? "text-[34px]" : "text-title-2"}`}><Count to={d.value} decimals={d.value % 1 ? 1 : o.decimals} suffix={o.suffix ?? "%"} /></span> },
        { at: [x(i), y0 - 0.2, 0], w: o.labelW ?? slot * 49 - 8, node: <div className={`leading-tight ${o.big ? "text-title-3" : "text-callout"} ${i < (o.lit ?? 1) ? "font-semibold" : "text-ink-2"}`}>{d.label}</div> },
      ]),
      ...o.ticks.map((t): Label => ({ at: [x0 - 0.2, y(t), 0], align: "right", node: tick(o.fmt ? o.fmt(t) : t) })),
    ],
  };
}

// plain-language reading of the figure, right of the chart
export const Reading = ({ children, w = 290 }: { children: ReactNode; w?: number }) => (
  <div className="absolute right-[72px] top-[150px]" style={{ width: w }}>
    <Fade delay={1.5} className="space-y-4 border-l border-ink/20 pl-5 text-[18px] leading-[1.45] text-ink-2 [&_b]:font-semibold [&_b]:text-ink">{children}</Fade>
  </div>
);

// three-line table, the way journals set them
export function Table({ head, body, cols: widths, size = "text-body" }: { head: string[]; body: ReactNode[][]; cols: string; size?: string }) {
  return (
    <div className={`w-full border-y-2 border-ink/70 ${size}`}>
      <Fade delay={0.6} className="border-b border-ink/40 py-2.5 font-semibold"><Row widths={widths} cells={head} /></Fade>
      {body.map((r, i) => (
        <Fade key={i} delay={0.75 + i * 0.1} className={`py-2.5 leading-snug ${i ? "border-t border-ink/10" : ""}`}><Row widths={widths} cells={r} /></Fade>
      ))}
    </div>
  );
}
const Row = ({ cells, widths }: { cells: ReactNode[]; widths: string }) => (
  <div className="grid items-center gap-x-6" style={{ gridTemplateColumns: widths }}>
    {cells.map((c, i) => <div key={i} className="tabular">{c}</div>)}
  </div>
);
