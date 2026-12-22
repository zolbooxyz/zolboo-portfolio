"use client";

import type { ReactNode } from "react";
import * as D from "@/lib/defense";
import { cols, Reading, rows, Table, type Chart } from "./charts";
import type { Shot } from "./engine";
import { arc, ball, beam, C, capsule, compose, filled, orbit, rod, text, type Group, type RGB, type V3 } from "./formations";
import { Count, Fade, Huge, Words } from "./type";

// The defence talk, beat by beat, in the order of an academic report. → moves on
// and the same 12,000 particles rearrange. Table and figure numbers follow the
// report; results beats only read the numbers, conclusions come in part VI.

export type Label = { at: V3; align?: "left" | "center" | "right"; w?: number; node: ReactNode };
export type Beat = {
  section: number;
  title?: string;
  sub?: ReactNode;
  caption?: string; // «Зураг 2.3. ...» or «Хүснэгт 2.7. ...»
  source?: string;
  original?: string; // the SPSS figure itself, shown with S
  shot: Shot;
  ui?: ReactNode;
  labels?: Label[];
};

export const SECTIONS = ["", "I. Удиртгал", "II. Онолын үндэс, арга зүй", "III. Орчны шинжилгээ", "IV. Асуулгын судалгааны үр дүн", "V. Стратегийн шинжилгээ", "VI. Дүгнэлт, санал"];

const SURVEY = "Эх сурвалж: Судалгааны асуулга, SPSS боловсруулалт (2026)";
const mix = (a: RGB, k: number): RGB => [a[0] * k, a[1] * k, a[2] * k];
const still = 0.035; // sway small enough to read an axis
const chart = (...cs: Chart[]) => ({ shot: { sway: still, make: () => compose(cs.flatMap((c) => c.groups), 3) } as Shot, labels: cs.flatMap((c) => c.labels) });
const FIVE = [C.blue, C.teal, C.purple, C.green, C.orange];
// numbered list with particle numerals
const numerals = (n: number, top: number, step: number, x = -11.6, h = 0.95): Group[] =>
  Array.from({ length: n }, (_, i): Group => ({ at: text(String(i + 1), [x, top - i * step, 0], h, 0.3), w: 1, col: FIVE[i], size: 0.72 }));
// quiet rolling floor for text and table beats, clear of the copy
const backdrop = (col: RGB = C.blue): Group[] => [
  { at: (r) => { const x = (r() - 0.5) * 46, z = -r() * 16 + 4; return [x, -8 + Math.sin(x * 0.45) * Math.cos(z * 0.35) * 0.7, z]; }, w: 4, col: mix(col, 0.4), size: 0.8 },
];
const Item = ({ h, children }: { h?: string; children: ReactNode }) => (
  <div>{h && <div className="text-title-2 font-semibold leading-tight">{h}</div>}<div className={`${h ? "mt-1 text-[18px] text-ink-2" : "text-title-3"} leading-snug`}>{children}</div></div>
);

// ── layouts ───────────────────────────────────────────────────────────────
const PARTS: [string, string][] = [
  ["Удиртгал", "Үндэслэл, асуудал, зорилго, зорилт"],
  ["Онолын үндэс, арга зүй", "Kotler, Keller; SOR загвар; түүвэр; шинжилгээний арга"],
  ["Орчны шинжилгээ", "PESTEL, дотоод орчин"],
  ["Асуулгын судалгааны үр дүн", "Тодорхойлох статистик, корреляц, Factor, регресс"],
  ["Стратегийн шинжилгээ", "SWOT, TOWS, Алсын хараа-2050, ТХЗ, төлөвлөгөө"],
  ["Дүгнэлт, санал", "Дүгнэлт, санал, хязгаарлалт, эх сурвалж"],
];
const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

const STAGE_X = (i: number) => i * 5 - 10;
const STAGES: [string, string, string][] = [
  ["Хэрэгцээг танин мэдэх", "Тулгарч буй асуудал, анхаардаг зүйл, хүндрэл", "Асуулт 7–10"],
  ["Мэдээлэл хайх", "Мэдээллийн эх сурвалж, мэдээлэл авах сонирхол", "Асуулт 21, 26"],
  ["Хувилбаруудыг үнэлэх", "Сонгох 13 шалгуур, анх сонгосон шалтгаан", "13 шалгуур, Асуулт 15"],
  ["Худалдан авах шийдвэр", "Зарцуулалт, газар, хэлбэр, худалдан авах сонирхол", "Асуулт 19, 20, 22, 25, 27"],
  ["Худалдан авсны дараах", "Сэтгэл ханамж, брэнд солих, санал болгох хандлага", "Асуулт 16–18, 28"],
];

const SOR_S: V3[] = [[-7.6, 2.6, 0], [-7.6, 0, 0], [-7.6, -2.6, 0]];
const SOR_O: V3 = [1, 0, 0];
const SOR_R: V3 = [8.6, 0, 0];

const SAMPLE = (c: V3, g = 0.44): V3[] => Array.from({ length: 384 }, (_, i) => [c[0] + (Math.floor(i / 16) - 11.5) * g, c[1] + (7.5 - (i % 16)) * g, c[2]]);
const sampleShape = (c: V3) => () => {
  const p = SAMPLE(c);
  return compose([...p.slice(0, 100).map((q): Group => ({ at: ball(q, 0.17), w: 1.3, col: C.blue, size: 0.8 })), ...p.slice(100).map((q): Group => ({ at: ball(q, 0.12), w: 0.7, col: mix(C.gray, 1.1), size: 0.6 }))], 4);
};

const QGROUPS: [string, number, string][] = [
  ["Ерөнхий мэдээлэл", 6, "Асуулт 1–6"],
  ["Шим тэжээлийн хэрэгцээ, хэрэглээ", 7, "Асуулт 7–13"],
  ["Бүтээгдэхүүн сонгох, худалдан авах зан төлөв", 9, "Асуулт 14–22, 13 шалгуур"],
  ["Брэндийн танигдалт, сонирхол", 6, "Асуулт 23–28"],
  ["Нээлттэй асуулт", 1, "Асуулт 29"],
];

const KIND: Record<string, { col: RGB; text: string }> = {
  Боломж: { col: C.green, text: "text-green" },
  Аюул: { col: C.red, text: "text-red" },
  Шаардлага: { col: C.orange, text: "text-orange" },
};
const pestelAt = (i: number): V3 => [(i % 3) * 8.1 - 10.4, i < 3 ? 1.9 : -2.5, 0];

// correlation matrix: lower triangle, sphere radius follows rho
const CELL = 1.62;
const rhoAt = (r: number, c: number): V3 => [-5.2 + c * 2.25, 3.1 - r * CELL, 0];
const rhoShape = () =>
  compose([
    ...D.RHO.flatMap((row, r) => row.map(([v], c): Group => ({ at: ball(rhoAt(r, c), 0.14 + v * 0.5, 0.5), w: 0.12 + v * 1.7, col: r === 4 && c === 0 ? C.green : mix(C.blue, 0.5 + v * 0.6), size: 0.85 }))),
    ...D.RHO.map((_, r): Group => ({ at: beam(-6.3, 4.9, 3.1 - r * CELL - CELL / 2, 3.12 - r * CELL - CELL / 2, 0.02), w: 0.45, col: mix(C.gray, 0.8), size: 0.5 })),
  ], 6);

// scree plot
const SX = (i: number) => -10.2 + i * 1.1;
const SY = (v: number) => -3.6 + v * 0.78;
const screeShape = () =>
  compose([
    ...D.EIGEN.map((v, i): Group => ({ at: ball([SX(i), SY(v), 0], i < 2 ? 0.34 : 0.2), w: i < 2 ? 0.8 : 0.28, col: i === 0 ? C.blue : i === 1 ? C.orange : mix(C.white, 0.6), size: 0.85 })),
    ...D.EIGEN.slice(1).map((v, i): Group => {
      const a: V3 = [SX(i), SY(D.EIGEN[i]), 0];
      const b: V3 = [SX(i + 1), SY(v), 0];
      return { at: rod(a, b, 0.08), w: Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.22, col: mix(C.white, 0.45), size: 0.7 };
    }),
    ...[0, 2, 4, 6, 8].map((t): Group => ({ at: beam(-11, 3.9, SY(t), SY(t) + 0.02, 0.02), w: 0.35, col: mix(C.gray, 0.8), size: 0.5 })),
    { at: beam(-11, 3.9, SY(1), SY(1) + 0.03, 0.02), w: 1, col: mix(C.red, 0.8), size: 0.6 },
  ], 6);

// loadings: one row per criterion, one column per factor
const LX = [-5.4, 0.5];
const LY = (i: number) => 3.35 - i * 0.615;
const LEN = 3.9;
const loadShape = () =>
  compose([
    ...D.LOADINGS.flatMap((d, i) => [0, 1].flatMap((k): Group[] => {
      const v = d.l[k];
      if (!v) return [];
      const main = v === Math.max(d.l[0] ?? 0, d.l[1] ?? 0);
      const col = k ? C.orange : C.blue;
      return [{ at: beam(LX[k], LX[k] + v * LEN, LY(i) - 0.18, LY(i) + 0.18), w: v, col: main ? col : mix(col, 0.35), size: 0.8 }];
    })),
    ...LX.map((x): Group => ({ at: beam(x - 0.04, x, LY(12.6), LY(-0.5), 0.02), w: 0.3, col: mix(C.gray, 1.2), size: 0.5 })),
  ], 8);

const FACTOR_OF = D.LOADINGS.map((d, i) => ({ name: d.name, v: Math.max(d.l[0] ?? 0, d.l[1] ?? 0), k: i < 7 ? 0 : 1, i: i < 7 ? i : i - 7, n: i < 7 ? 7 : 6 }));
const factorAt = ({ k, i, n }: { k: number; i: number; n: number }): V3 => {
  const a = Math.PI / 2 - (i / n) * Math.PI * 2;
  return [(k ? 6.2 : -6.2) + Math.cos(a) * 4.2, -0.4 + Math.sin(a) * 3, Math.sin(a) * -1.2];
};
const clusterShape = () =>
  compose([
    // sphere volume follows the loading
    ...FACTOR_OF.map((f): Group => ({ at: ball(factorAt(f), 0.68 * Math.cbrt(f.v)), w: f.v, col: f.k ? C.orange : C.blue, size: 0.85 })),
    { at: orbit([-6.2, -0.4, 0], 4.2, 0.8, 0.12), w: 0.7, col: mix(C.blue, 0.6), size: 0.6 },
    { at: orbit([6.2, -0.4, 0], 4.2, 0.8, 0.12), w: 0.7, col: mix(C.orange, 0.5), size: 0.6 },
  ], 8);

const SRC_Y = [2.5, -0.3, -3.1];
const CORE: V3 = [7.2, -0.2, 0];
const SRC_X = -2.6;
const flowShape = () =>
  compose([
    ...D.COEFS.flatMap((b, i): Group[] => {
      const col = b.sig ? C.green : mix(C.gray, 1.5);
      const at: V3 = [SRC_X, SRC_Y[i], 0];
      return [
        { at: ball(at, 0.45 + b.beta * 1.1), w: 0.1 + b.beta * 0.5, col, size: 0.9 },
        // stream density follows β; the non-significant ones never arrive
        { at: ball(at, 0.2 + b.beta * 0.7), w: b.beta * 1.9, col: mix(col, 1.1), size: b.sig ? 1 : 0.8, flow: b.sig ? 1 : 0.55 },
      ];
    }),
    { at: ball(CORE, 1.6, 0.2), w: 0.5, col: mix(C.white, 0.6), size: 0.85 },
    { at: orbit(CORE, 2.4, 0.5), w: 0.12, col: mix(C.green, 0.7), size: 0.6 },
  ], 9);

const quad = (i: number): V3 => [i % 2 ? 1.6 : -11, i < 2 ? 2.2 : -2.75, 0];
const QUAD_COL: Record<string, RGB> = { "text-green": C.green, "text-orange": C.orange, "text-blue": C.blue, "text-red": C.red };
const letters = (data: typeof D.SWOT_FULL, h: number) => () =>
  compose(data.map((q, i) => ({ at: text(q.k, quad(i), h, 0.5), w: q.k.length, col: QUAD_COL[q.tint], size: 0.75 })), 12);
const quadLabels = (data: typeof D.SWOT_FULL, dx: number): Label[] =>
  data.map((q, i) => ({
    at: [quad(i)[0] + dx, quad(i)[1], 0],
    align: "left",
    w: 470,
    node: (
      <>
        <div className={`text-title-3 font-semibold ${q.tint}`}>{q.name}</div>
        <ul className="mt-1.5 space-y-1.5 text-[18px] leading-snug">{q.items.map((x) => <li key={x}>{x}</li>)}</ul>
      </>
    ),
  }));

const START: V3 = [6.6, -0.2, 0];
const opening: Shot = { make: () => compose(capsule(START, 1.75, 1.8, -0.55)), pivot: START, spin: 0.45 };

const list = (items: ReactNode[], top: number, step: number, w = 1050): Label[] => items.map((node, i) => ({ at: [-10.7, top - i * step, 0], align: "left", w, node }));

// ── the talk ──────────────────────────────────────────────────────────────
export const BEATS: Beat[] = [
  {
    section: 0,
    shot: opening,
    ui: (
      <div className="absolute inset-0 px-[72px] py-[52px]">
        <Fade delay={0.1} className="text-[18px] font-semibold leading-snug text-ink-2">ШИНЖЛЭХ УХААН ТЕХНОЛОГИЙН ИХ СУРГУУЛЬ<br />БИЗНЕСИЙН АХИСАН ТҮВШНИЙ СУРГУУЛЬ</Fade>
        <div className="mt-[86px] w-[690px]">
          <Fade delay={0.2} className="mb-4 text-title-3 text-tint">BAM700 Бизнесийн шинжилгээний аргууд · Бие даалт</Fade>
          <Words className="text-[46px] font-bold leading-[1.14] tracking-tight">Витамин импортлогч компанийн эхчүүдийн цувралын хэрэглэгчийн худалдан авах зан төлөв</Words>
        </div>
        <Fade delay={1.4} className="absolute bottom-[52px] left-[72px] text-[18px] leading-relaxed">
          <div><span className="text-ink-2">Илтгэгчид:</span> {D.MEMBERS.map((m) => m.replace(" ", " ")).join(", ")}</div>
          <div className="text-ink-2">Улаанбаатар хот, 2026 он</div>
        </Fade>
      </div>
    ),
  },
  {
    section: 0,
    title: "Илтгэлийн бүтэц",
    shot: { sway: 0.05, make: () => compose([...ROMAN.map((r, i): Group => ({ at: text(r, [i % 2 ? 1.4 : -10.9, 2.5 - Math.floor(i / 2) * 2.7, 0], 1.05, 0.4), w: 1, col: [C.blue, C.teal, C.purple, C.green, C.orange, C.pink][i], size: 0.75 })), ...backdrop()]) },
    labels: PARTS.map(([h, t], i) => ({ at: [i % 2 ? 2.8 : -9.5, 2.5 - Math.floor(i / 2) * 2.7, 0], align: "left", w: 450, node: <Item h={h}>{t}</Item> })),
  },

  // ── I ──
  {
    section: 1,
    title: "Судалгааны үндэслэл",
    source: "Эх сурвалж: WHO (n.d.), Mordor Intelligence (2026b), Компанийн дотоод мэдээлэл (2026)",
    shot: { pivot: [6.4, 0.6, 0], sway: 0.16, make: () => compose([{ at: text("11.07%", [6.4, 0.9, 0], 2.15, 0.8), w: 6, col: C.green, size: 0.9 }, { at: orbit([6.4, 0.9, 0], 6.2, 0.3), w: 0.5, col: mix(C.green, 0.5), size: 0.6 }]) },
    ui: (
      <div className="absolute left-[72px] top-[168px] w-[500px] space-y-7">
        {[
          ["Бичил тэжээлийн хэрэгцээ", "ДЭМБ жирэмсэн эмэгтэйчүүдэд өдөр бүр 30–60 мг төмөр, 400 мкг фолийн хүчлийг нэмэлтээр хэрэглэхийг зөвлөдөг."],
          ["Зах зээлийн өсөлт", "Жирэмсний үеийн нэмэлт бүтээгдэхүүний дэлхийн зах зээл 2025 онд 4.01 тэрбум ам.доллар байсан. 2031 онд 7.51 тэрбумд хүрэх төлөвтэй."],
          ["Судлагдаагүй байдал", "Компани эхчүүдийн цувралын 10 бүтээгдэхүүн борлуулдаг. Зорилтот хэрэглэгчийн худалдан авах зан төлөвийг өмнө нь судлаагүй."],
        ].map(([h, t], i) => <Fade key={h} delay={0.7 + i * 0.25}><Item h={h}>{t}</Item></Fade>)}
      </div>
    ),
    labels: [{ at: [6.4, -1.3, 0], w: 420, node: <div className="text-title-3 leading-snug text-ink-2">Жирэмсний үеийн нэмэлт бүтээгдэхүүний дэлхийн зах зээлийн жилийн дундаж өсөлт, 2026–2031</div> }],
  },
  {
    section: 1,
    title: "Тулгамдсан асуудал",
    source: "Эх сурвалж: Компанийн дотоод мэдээлэл, вэбсайт (2026)",
    shot: {
      sway: 0.05,
      make: () =>
        compose([
          { at: ball([-8.2, 1.6, 0], 0.8), w: 1, col: C.orange }, { at: orbit([-8.2, 1.6, 0], 2, 0.45), w: 0.35, col: mix(C.orange, 0.6), size: 0.6 },
          // volumes to scale: ≈4,800 / ≈70,000
          { at: ball([-0.5, 1.6, 0], 1.75), w: 3, col: mix(C.blue, 0.75), size: 0.85 }, { at: ball([2.4, 1.6, 0], 1.75 * Math.cbrt(4800 / 70000)), w: 0.6, col: C.green },
          { at: arc([8.2, 1.6, 0], 1.6, 0.2), w: 1.5, col: C.pink, size: 0.85 },
        ]),
    },
    labels: ([
      [-8.2, "text-orange", "1. Эмийн сангийн сувгийн хүртээмж", "Бүтээгдэхүүнийг эмийн сангаар зөвхөн нэг сүлжээгээр борлуулдаг."],
      [0.2, "text-blue", "2. Сошиал сувгийн үр ашгийн хэмжилт", "Facebook хуудас ≈70,000 дагагчтай. Вэбсайтаар ≈4,800 хэрэглэгч худалдан авсан. Хоорондын хөрвөлтийг хэмждэггүй."],
      [8.2, "text-pink", "3. Зорилтот хэрэглэгчийн мэдээлэл", "Цувралын танигдалт, худалдан авах зан төлөв, сонгох шалгуурыг судалсан мэдээлэл байхгүй."],
    ] as [number, string, string, string][]).map(([x, c, h, t]) => ({ at: [x, -0.9, 0] as V3, w: 345, node: <><div className={`text-title-2 font-semibold leading-tight ${c}`}>{h}</div><div className="mt-2.5 text-[18px] leading-snug text-ink-2">{t}</div></> })),
  },
  {
    section: 1,
    title: "Судалгааны зорилго, зорилт",
    shot: { sway: 0.04, make: () => compose([...numerals(5, 1.55, 1.3, -11.4, 0.72), ...backdrop()]) },
    ui: (
      <Fade delay={0.5} className="absolute left-[72px] right-[72px] top-[124px] text-title-2 leading-snug">
        <b className="font-semibold text-tint">Зорилго: </b>Эхчүүдийн цувралын зорилтот хэрэглэгчдийн худалдан авах зан төлөвийг тодорхойлж, компанид маркетинг, борлуулалтын стратегийн санал гаргах.
      </Fade>
    ),
    labels: list([
      "PESTEL болон дотоод орчны шинжилгээгээр боломж, аюул, давуу, сул талыг тодорхойлох",
      "Зорилтот бүлгийн ЭМНБ-ий хэрэгцээ, хэрэглээ, худалдан авах зан төлөвийг асуулгаар тодорхойлох",
      "Бүтээгдэхүүн сонгох 13 шалгуурыг ач холбогдлоор нь эрэмбэлэх",
      "Цувралын танигдалт, сонирхлыг тодорхойлж, нөлөөлөх хүчин зүйлийг SOR загвараар шалгах",
      "SWOT, TOWS шинжилгээгээр стратеги гаргаж, Алсын хараа-2050 бодлоготой уялдуулах",
    ].map((t) => <Item key={t}>{t}</Item>), 1.55, 1.3),
    source: "ЭМНБ: эрүүл мэндийн нэмэлт бүтээгдэхүүн. Зорилтот хэрэглэгч: жирэмслэхээр төлөвлөж буй, жирэмсэн, хөхүүл эмэгтэйчүүд",
  },

  // ── II ──
  {
    section: 2,
    title: "Онолын үндэс: худалдан авах шийдвэрийн үе шат",
    caption: "Хүснэгт 2.1. Худалдан авах шийдвэрийн үе шат ба асуулгын уялдаа",
    source: "Эх сурвалж: Kotler, Keller (2016)-ийн загварт үндэслэн судлаач боловсруулсан",
    shot: {
      sway: 0.06,
      make: () =>
        compose([
          ...FIVE.flatMap((col, i): Group[] => [{ at: ball([STAGE_X(i), 1.9, 0], 0.95), w: 1, col }, { at: orbit([STAGE_X(i), 1.9, 0], 1.6, 0.4), w: 0.22, col: mix(col, 0.7), size: 0.6 }]),
          ...[0, 1, 2, 3].map((i): Group => ({ at: text("→", [STAGE_X(i) + 2.5, 1.9, 0], 0.9, 0.1), w: 0.2, col: mix(C.white, 0.6), size: 0.6 })),
        ]),
    },
    labels: STAGES.map(([h, t, q], i) => ({ at: [STAGE_X(i), -0.1, 0], w: 226, node: <><div className="text-title-3 font-semibold leading-tight">{h}</div><div className="mt-2 text-body leading-snug text-ink-2">{t}</div><div className="mt-2 text-body font-medium text-tint">{q}</div></> })),
  },
  {
    section: 2,
    title: "Судалгааны загвар: SOR",
    caption: "Зураг 2.1. Судалгааны загвар",
    source: "Эх сурвалж: Mehrabian, Russell (1974)-ийн SOR загварыг ашиглан судлаач боловсруулсан",
    shot: {
      core: SOR_O,
      sway: 0.05,
      make: () =>
        compose([
          ...SOR_S.flatMap((p): Group[] => [{ at: ball(p, 0.75), w: 0.8, col: C.blue }, { at: ball(p, 0.4), w: 0.8, col: C.blue, flow: 1 }]),
          { at: ball(SOR_O, 1.3), w: 1.5, col: C.purple },
          { at: ball(SOR_R, 1.3), w: 1.5, col: C.green },
          { at: rod([2.6, 0, 0], [6.4, 0, 0], 0.16), w: 0.5, col: mix(C.white, 0.7), size: 0.7 },
          { at: text("→", [6.2, 0, 0], 1, 0.1), w: 0.2, col: C.white, size: 0.6 },
        ]),
    },
    labels: [
      { at: [-7.6, 4.35, 0], node: <span className="text-title-3 font-semibold text-blue">Өдөөгч (S)</span> },
      { at: [1, 4.35, 0], node: <span className="text-title-3 font-semibold text-purple">Организм (O)</span> },
      { at: [8.6, 4.35, 0], node: <span className="text-title-3 font-semibold text-green">Хариу үйлдэл (R)</span> },
      ...([["Бүтээгдэхүүний чанар", "5 шалгуур"], ["Үнэ, хялбар байдал", "5 шалгуур"], ["Бусдын нөлөө", "3 шалгуур"]].map(([h, t], i): Label => ({ at: [SOR_S[i][0] - 1, SOR_S[i][1], 0], align: "right", w: 190, node: <><div className="text-[18px] font-semibold leading-tight">{h}</div><div className="text-callout text-ink-2">{t}</div></> }))),
      { at: [1, -1.6, 0], w: 260, node: <><div className="text-title-3 font-semibold leading-tight">Мэдээлэл авах сонирхол</div><div className="mt-1 text-body text-ink-2">Асуулт 26</div></> },
      { at: [8.6, -1.6, 0], w: 310, node: <><div className="text-title-3 font-semibold leading-tight">Худалдан авах сонирхол, санал болгох хандлага</div><div className="mt-1 text-body text-ink-2">Асуулт 27, 28-ын дундаж</div></> },
      { at: [1, -4.1, 0], w: 420, node: <span className="text-body text-ink-2">Хяналтын хувьсагч: нас, бүлэг, орлого (Асуулт 1, 2, 5)</span> },
    ],
  },
  {
    section: 2,
    title: "Түүвэр, мэдээлэл цуглуулалт",
    source: "Эх сурвалж: Cochran (1977)-ийн томьёогоор судлаач тооцсон. Цэг бүр нэг хүн: 384-өөс 100 нь бодит оролцогч",
    shot: { pivot: [6.1, 0, 0], sway: 0.12, make: sampleShape([6.1, -0.1, 0]) },
    ui: (
      <div className="absolute left-[72px] top-[150px] w-[500px]">
        <Fade delay={0.5} className="text-title-2 leading-snug"><i>n</i> = <i>Z</i>² · <i>p</i>(1 − <i>p</i>) / <i>e</i>²<br /><span className="text-ink-2">= 1.96² · 0.5 · 0.5 / 0.05² ≈</span> <b className="font-bold">384</b></Fade>
        <div className="mt-7">
          <Table cols="215px 1fr" size="text-[18px]" head={["Үзүүлэлт", "Утга"]} body={[
            ["Бодит түүвэр", "100 оролцогч"],
            ["Алдааны хязгаар", "±9.8% (95% итгэлцэл)"],
            ["Түүврийн арга", "Магадлалын бус, зорилгот"],
            ["Хэрэгсэл", "Google Forms асуулга"],
            ["Хугацаа", "2026 оны 12-р сарын 3–8"],
          ]} />
        </div>
      </div>
    ),
  },
  {
    section: 2,
    title: "Асуулгын бүтэц",
    sub: "29 асуулт, бүтээгдэхүүн сонгох 13 шалгуурын Ликерт хүснэгт. Бөмбөлөг бүр нэг асуулт, цагираг нь 13 шалгуур",
    source: "Хэмжих хуваарь: нэрлэсэн, эрэмбийн, олон сонголттой, Ликертийн 5 оноо",
    shot: {
      sway: 0.06,
      make: () =>
        compose(QGROUPS.flatMap(([, n], g): Group[] => [
          ...Array.from({ length: n }, (_, i): Group => {
            const R = n === 1 ? 0 : 0.42 * Math.sqrt(i + 0.5);
            const a = i * 2.4;
            return { at: ball([STAGE_X(g) + R * Math.cos(a) * 1.15, 1.2 + R * Math.sin(a) * 1.15, 0], 0.34), w: 1, col: FIVE[g] };
          }),
          ...(g === 2 ? Array.from({ length: 13 }, (_, i): Group => ({ at: ball([STAGE_X(2) + Math.cos((i / 13) * 6.283) * 2.1, 1.2 + Math.sin((i / 13) * 6.283) * 2.1, 0], 0.2), w: 0.45, col: mix(C.purple, 0.8) })) : []),
        ])),
    },
    labels: QGROUPS.map(([h, n, q], i) => ({ at: [STAGE_X(i), -1.3, 0], w: 220, node: <><div className="text-[34px] font-bold leading-none"><Count to={n} /></div><div className="mt-2.5 text-[18px] font-semibold leading-tight">{h}</div><div className="mt-2 text-body text-ink-2">{q}</div></> })),
  },
  {
    section: 2,
    title: "Шинжилгээний арга",
    sub: "Хариултыг Microsoft Excel-д кодчилж, IBM SPSS Statistics программаар боловсруулсан",
    shot: { sway: 0.05, make: () => compose(backdrop(C.purple)) },
    ui: (
      <div className="absolute left-[72px] right-[72px] top-[158px]">
        <Table cols="350px 1fr 260px" size="text-[18px]" head={["Арга", "Зорилго", "Хамрах асуулт"]} body={[
          ["Давтамж, хувь", "Оролцогчдын бүтэц, хэрэглээ, зан төлөвийг тодорхойлох. Олон сонголттой асуултыг Multiple Response функцээр тоолсон", "Асуулт 1–25"],
          ["Дундаж, стандарт хазайлт", "Шалгуур, сонирхлын үнэлгээг эрэмбэлэх", "13 шалгуур, Асуулт 26–28"],
          ["Cronbach’s alpha", "Бүлэг доторх асуултуудын найдвартай байдлыг шалгах", "13 шалгуур, Асуулт 27, 28"],
          ["Spearman корреляц", "SOR загварын хэсгүүдийн холбоог шалгах", "13 шалгуур, Асуулт 26–28"],
          ["Хүчин зүйлийн шинжилгээ (PCA, Varimax)", "13 шалгуурыг цөөн хүчин зүйлд нэгтгэх", "13 шалгуур"],
          ["Олон хүчин зүйлийн регресс (Enter)", "Хариу үйлдэлд нөлөөлөх хүчин зүйлийг тодорхойлох", "2 хүчин зүйл, Асуулт 26–28"],
        ]} />
      </div>
    ),
  },
  {
    section: 2,
    title: "Хэмжүүрийн найдвартай байдал",
    sub: "Шалгуур: Cronbach’s alpha 0.7-оос их бол найдвартай (Nunnally, 1978)",
    caption: "Хүснэгт 2.2. Загварын хүчин зүйл ба асуулгын уялдаа",
    source: SURVEY,
    shot: {
      sway: 0.05,
      make: () =>
        compose(D.ALPHA.flatMap((x, i): Group[] => {
          const c: V3 = [i * 6 - 9, 0.6, 0];
          const a = Number(x.a);
          const t = Math.PI / 2 - 0.7 * Math.PI * 2;
          return [
            { at: arc(c, 2, 0.24, 0, a), w: a * 2.4, col: i === 3 ? C.green : C.purple, size: 0.85 },
            { at: arc(c, 2, 0.1, a, 1), w: 0.06, col: C.gray, size: 0.6 },
            { at: rod([c[0] + Math.cos(t) * 1.6, c[1] + Math.sin(t) * 1.6, 0.4], [c[0] + Math.cos(t) * 2.5, c[1] + Math.sin(t) * 2.5, 0.4], 0.06), w: 0.12, col: C.white, size: 0.7 },
          ];
        })),
    },
    ui: <Fade delay={1.7} className="absolute inset-x-[72px] bottom-[104px] text-center text-[18px] text-ink-2">Дөрвөн бүлэг бүгд 0.7-оос их гарсан тул асуултуудын дунджийг цаашдын шинжилгээнд ашигласан. Цагаан зураас нь 0.7-ийн босго.</Fade>,
    labels: D.ALPHA.flatMap((x, i): Label[] => [
      { at: [i * 6 - 9, 1.05, 0], node: <div className="text-[38px] font-bold leading-none"><Count to={Number(x.a)} decimals={3} /></div> },
      { at: [i * 6 - 9, -2.1, 0], w: 270, node: <><div className="text-title-3 font-semibold leading-tight">{x.name}</div><div className="mt-1 text-body text-ink-2">{x.n}</div></> },
    ]),
  },

  // ── III ──
  {
    section: 3,
    title: "Гадаад орчин: PESTEL шинжилгээ",
    caption: "Хүснэгт 1.2. Компанийн PESTEL шинжилгээ (гол баримтууд)",
    source: "Эх сурвалж: UNICEF Mongolia (2025), Монголбанк (2026), ikon.mn (2026), DataReportal (2025), World Bank, Эрүүл мэндийн сайд (2025)",
    shot: {
      make: () =>
        compose([
          ...D.PESTEL.flatMap((p, i): Group[] => [
            { at: text(p.k, pestelAt(i), 1.3, 0.4), w: 1, col: KIND[p.kind].col, size: 0.75 },
            { at: orbit(pestelAt(i), 1.3, 1.2), w: 0.3, col: mix(KIND[p.kind].col, 0.7), size: 0.6 },
          ]),
          { at: ball([0, 0, -5], 14), w: 0.6, col: C.gray, size: 0.6 },
        ]),
    },
    labels: D.PESTEL.map((p, i) => ({
      at: [pestelAt(i)[0] + 1.7, pestelAt(i)[1], 0] as V3,
      align: "left" as const,
      w: 222,
      node: <><div className="text-body font-semibold">{p.name}</div><div className="mt-0.5 text-[30px] font-bold leading-tight tracking-tight">{p.big}</div><div className="text-body leading-snug text-ink-2">{p.text}</div><div className={`mt-1 text-body font-semibold ${KIND[p.kind].text}`}>{p.kind}</div></>,
    })),
  },
  {
    section: 3,
    title: "Дотоод орчны шинжилгээ",
    caption: "Хүснэгт 1.3. Компанийн дотоод орчны шинжилгээний нэгтгэл",
    source: "Эх сурвалж: Компанийн дотоод мэдээлэл, вэбсайт (2026)",
    shot: { sway: 0.05, make: () => compose(backdrop(C.green)) },
    ui: (
      <div className="absolute left-[72px] right-[72px] top-[128px]">
        <Table cols="190px 1fr 330px" size="text-[18px]" head={["Тал", "Баримт", "Үнэлгээ"]} body={([
          ["Үйлчилгээ, бүтээгдэхүүн", "Гадаадын 2 брэндийн албан ёсны дистрибьютер. 24 нэр төрлийн бүтээгдэхүүнтэй", "+Гарал үүслийн баталгаа, төрөлжилт"],
          ["", "Эхчүүдийн цуврал: 10 бүтээгдэхүүн, 44,000–140,000₮. 2022 оноос үнэ нэмээгүй", "+Үнийн тогтвортой бодлого"],
          ["Маркетинг", "Facebook ≈70,000, Instagram ≈3,600 дагагч. Өөрийн онлайн дэлгүүртэй", "+Сошиал хүрээ өргөн"],
          ["", "Вэбсайтаар худалдан авсан ≈4,800 хэрэглэгч", "-Хөрвөлтийг хэмждэггүй"],
          ["", "Эмийн сангийн нэг сүлжээ", "-Хүртээмж хязгаарлагдмал"],
          ["Хүний нөөц", "Нийт 6 хүн", "-Өргөжихөд ачаалал ихтэй"],
          ["Санхүү", "Борлуулалт, ашгийн тоон мэдээлэл авах боломжгүй байсан", "-Гүйцэтгэлийг тоогоор үнэлэх боломжгүй"],
        ] as string[][]).map(([a, b, c]) => [<b key="a" className="font-semibold">{a}</b>, b, <span key="c" className={c[0] === "+" ? "text-green" : "text-red"}>{c[0] === "+" ? "Давуу: " : "Сул: "}{c.slice(1)}</span>])} />
      </div>
    ),
  },

  // ── IV ──
  {
    section: 4,
    title: "Оролцогчдын бүлэг",
    caption: "Зураг 2.2. Оролцогчдын бүлэг (N = 100)",
    source: SURVEY,
    original: "/present/zurag-2.2.png",
    ...chart(cols({ data: D.GROUP_OF, max: 40, ticks: [0, 10, 20, 30, 40], x0: -10.8, x1: 5, lit: 3, litCol: C.pink, col: C.purple })),
    ui: <Reading><p>Оролцогчдын <b>34%</b> нь жирэмсэн, <b>40%</b> нь хөхүүл эх байна.</p><p>Асуулгыг зөвхөн зорилтот бүлэгт илгээсэн. «Аль нь ч биш» гэж хариулсан <b>26%</b>-ийг жирэмслэхээр төлөвлөж буй гэж үзсэн.</p></Reading>,
  },
  {
    section: 4,
    title: "Оролцогчдын нас, өрхийн орлого",
    caption: "Хүснэгт 2.3. Насны бүтэц (N = 100)  ·  Хүснэгт 2.5. Өрхийн сарын дундаж орлого, төгрөг (N = 95)",
    source: SURVEY,
    ...chart(
      cols({ data: D.AGE, max: 40, ticks: [0, 10, 20, 30, 40], x0: -11.2, x1: -1.4, y0: -2.6, height: 5.6, lit: 2, litCol: C.teal, col: C.teal }),
      cols({ data: D.INCOME, max: 40, ticks: [0, 10, 20, 30, 40], x0: 1.6, x1: 11.8, y0: -2.6, height: 5.6, lit: 0, col: C.purple }),
    ),
    ui: <Fade delay={1.6} className="absolute inset-x-[72px] bottom-[100px] flex text-[18px] leading-snug text-ink-2"><p className="w-1/2 pr-10">Оролцогчдын <b className="text-ink">61%</b> нь 18–29 настай. <b className="text-ink">74%</b> нь Улаанбаатарт амьдардаг.</p><p className="w-1/2 pl-6">Хариулсан 95 хүний <b className="text-ink">80%</b> нь сард 2 сая төгрөгөөс дээш орлоготой.</p></Fade>,
  },
  {
    section: 4,
    title: "Тулгарч буй эрүүл мэндийн асуудал",
    caption: "Зураг 2.3. Оролцогчдод тулгарч буй эрүүл мэндийн асуудал (N = 100, олон сонголттой)",
    source: SURVEY,
    original: "/present/zurag-2.3.png",
    ...chart(rows({ data: D.HEALTH, max: 80, ticks: [0, 20, 40, 60, 80], step: 0.68, lit: 3, litCol: C.pink, col: C.pink })),
    ui: <Reading><p>100 оролцогч нийт <b>331</b> хариулт өгсөн.</p><p>Ядрах, сульдах <b>78%</b>, нойрны асуудал <b>45%</b>, сэтгэл санаа тогтворгүй болох <b>41%</b> байна.</p><p>Асуудал тулгараагүй гэсэн нь <b>6%</b>.</p></Reading>,
  },
  {
    section: 4,
    title: "Хэрэглэж буй витамин, нэмэлт бүтээгдэхүүн",
    caption: "Зураг 2.4. Хэрэглэж буй витамин, нэмэлт бүтээгдэхүүн (N = 100, олон сонголттой)",
    source: SURVEY,
    original: "/present/zurag-2.4.png",
    ...chart(rows({ data: D.VITAMINS, max: 60, ticks: [0, 20, 40, 60], step: 0.8, lit: 3, litCol: C.orange, col: C.orange })),
    ui: <Reading><p>Фолийн хүчил <b>58%</b>, төмөр <b>52%</b>, Д аминдэм <b>49%</b> байна.</p><p>Кальци, омега-3, олон найрлагат витамин тус бүр <b>34%</b>.</p><p>Пробиотик хэрэглэдэг нь <b>11%</b>.</p></Reading>,
  },
  {
    section: 4,
    title: "Витамин хэрэглэх байдал, сарын зарцуулалт",
    caption: "Хүснэгт 2.10. Витамин хэрэглэх байдал (N = 99)  ·  Хүснэгт 2.19. Сарын зарцуулалт, мянган төгрөг (N = 100)",
    source: SURVEY,
    ...chart(
      cols({ data: D.USAGE, max: 50, ticks: [0, 10, 20, 30, 40, 50], x0: -11.2, x1: -1.8, y0: -2.6, height: 5.6, lit: 1, litCol: C.green, col: C.green }),
      cols({ data: D.SPEND, max: 50, ticks: [0, 10, 20, 30, 40, 50], x0: 1.4, x1: 11.9, y0: -2.6, height: 5.6, lit: 0, col: C.teal }),
    ),
    ui: <Fade delay={1.6} className="absolute inset-x-[72px] bottom-[100px] flex text-[18px] leading-snug text-ink-2"><p className="w-1/2 pr-10">Оролцогчдын <b className="text-ink">49.5%</b> нь витаминаа тогтмол, <b className="text-ink">29.3%</b> нь заримдаа хэрэглэдэг.</p><p className="w-1/2 pl-6"><b className="text-ink">73%</b> нь витаминд сард 50–200 мянган төгрөг зарцуулдаг.</p></Fade>,
  },
  {
    section: 4,
    title: "Витамин сонгоход тулгардаг хүндрэл",
    caption: "Хүснэгт 2.9. Витамин сонгоход тулгардаг хүндрэл (N = 100, олон сонголттой)",
    source: SURVEY,
    ...chart(rows({ data: D.BARRIERS, max: 50, ticks: [0, 10, 20, 30, 40, 50], step: 0.74, lit: 1, litCol: C.red, col: C.red })),
    ui: <Reading><p><b>44%</b> нь витамин урагт сөргөөр нөлөөлөх вий гэж санаа зовдог.</p><p><b>39%</b> нь олон бүтээгдэхүүнээс сонгоход хэцүү, <b>33%</b> нь чанарт итгэлгүй гэж хариулсан.</p><p>Үнэ өндөр гэсэн нь <b>32%</b>.</p></Reading>,
  },
  {
    section: 4,
    title: "Витамины мэдээлэл авдаг эх сурвалж",
    caption: "Зураг 2.5. Витамины мэдээлэл авдаг эх сурвалж (N = 100, олон сонголттой)",
    source: SURVEY,
    original: "/present/zurag-2.5.png",
    ...chart(cols({ data: D.INFO, max: 80, ticks: [0, 20, 40, 60, 80], x0: -10.8, x1: 5.2, labelW: 108, litCol: C.blue, col: C.blue })),
    ui: <Reading><p>Оролцогчдын <b>71%</b> нь витамины мэдээллийг эмчээс авдаг.</p><p>Цахим сүлжээ <b>28%</b>, эмийн сангийн мэргэжилтэн <b>25%</b>, ээжүүдийн групп <b>24%</b> байна.</p></Reading>,
  },
  {
    section: 4,
    title: "Худалдан авах газар",
    caption: "Зураг 2.6. Худалдан авах газар (N = 100)",
    source: SURVEY,
    original: "/present/zurag-2.6.png",
    ...chart(cols({ data: D.WHERE, max: 60, ticks: [0, 20, 40, 60], x0: -10.8, x1: 5.2, lit: 2, litCol: C.green, col: C.green })),
    ui: <Reading><p>Оролцогчдын <b>52%</b> нь витаминаа эмийн сангаас, <b>31%</b> нь албан ёсны вебсайтаас худалдан авдаг.</p><p>Төрөлжсөн дэлгүүр <b>7%</b>, цахим сүлжээ <b>5%</b> байна.</p></Reading>,
  },
  {
    section: 4,
    title: "Бүтээгдэхүүн сонгох шалгуурын үнэлгээ",
    caption: "Зураг 2.7. Бүтээгдэхүүн сонгох шалгуурын дундаж үнэлгээ (N = 100, хаалтад стандарт хазайлт)",
    source: SURVEY,
    original: "/present/zurag-2.7.png",
    ...chart(rows({ data: D.CRITERIA, max: 5, ticks: [0, 1, 2, 3, 4, 5], decimals: 2, suffix: "", step: 0.63, len: 8.6, lit: 4, litCol: C.blue, col: C.blue, notes: D.CRITERIA_SD })),
    ui: <Reading w={275}><p>Үнэлгээ: 1 огт чухал биш, 5 маш чухал.</p><p>Чанарын баталгаажуулалт <b>4.04</b>, шинжлэх ухааны нотолгоо <b>3.98</b> оноотой.</p><p>Хамгийн бага нь үнэ <b>3.22</b>, сав баглаа боодол <b>3.10</b>.</p><p>13 шалгуурын дундаж бүгд 3‑аас дээш.</p></Reading>,
  },
  {
    section: 4,
    title: "Брэндийн танигдалт, хандлага",
    caption: "Зураг 2.8. Брэндийн танигдалт, худалдан авалт (N = 100)  ·  Хүснэгт 2.24. Эхчүүдийн цувралд хандах хандлага",
    source: SURVEY,
    original: "/present/zurag-2.8.png",
    ...chart(cols({ data: D.KNOWN, max: 40, ticks: [0, 10, 20, 30, 40], x0: -10.8, x1: -0.4, lit: 3, litCol: C.pink, col: C.pink, labelW: 165 })),
    ui: (
      <div className="absolute right-[72px] top-[160px] w-[500px]">
        <Table cols="1fr 44px 84px 70px" size="text-[18px]" head={["Асуулт", "N", "Дундаж", "SD"]} body={D.ATTITUDE} />
        <Fade delay={1.5} className="mt-6 space-y-3 text-[18px] leading-[1.45] text-ink-2"><p>Брэндийг <b className="text-ink">36%</b>, эхчүүдийн цувралыг <b className="text-ink">28%</b> нь сонссон. Цувралаас <b className="text-ink">16%</b> нь худалдан авч байсан.</p><p>Худалдан авах сонирхлын дундаж <b className="text-ink">3.85</b>, санал болгох хандлагынх <b className="text-ink">3.39</b> байна (1–5 оноо).</p></Fade>
      </div>
    ),
  },
  {
    section: 4,
    title: "SOR загварын хэсгүүдийн корреляц",
    caption: "Хүснэгт 2.25. SOR загварын хэсгүүдийн Spearman корреляц (rho, хаалтад p утга). Бөмбөлгийн хэмжээ rho-г дагана",
    source: SURVEY,
    shot: { sway: still, make: rhoShape },
    ui: <Reading><p>Мэдээлэл авах сонирхол ба хариу үйлдлийн холбоо хамгийн хүчтэй: <b>rho = 0.569</b>, p &lt; 0.001.</p><p>Бусдын нөлөө <b>0.268</b>, үнэ, хялбар байдал <b>0.251</b>, чанар <b>0.201</b>. Гурвуулаа хариу үйлдэлтэй сул эерэг холбоотой (p &lt; 0.05).</p></Reading>,
    labels: [
      ...D.RHO_NAMES.map((n, r): Label => ({ at: [-6.5, 3.1 - r * CELL, 0], align: "right", w: 245, node: <span className={`text-[18px] leading-tight ${r === 4 ? "font-semibold" : ""}`}>{r + 1}. {n}</span> })),
      ...D.RHO.flatMap((row, r) => [
        ...row.map(([v, p], c): Label => ({ at: [rhoAt(r, c)[0] + 0.36 + v * 0.55, rhoAt(r, c)[1], 0], align: "left", node: <div className="whitespace-nowrap leading-none"><div className={`text-[18px] font-bold ${r === 4 && c === 0 ? "text-green" : ""}`}><Count to={v} decimals={3} /></div><div className="mt-0.5 text-footnote text-muted">({p})</div></div> })),
        { at: rhoAt(r, r), node: <span className="relative -top-3 text-[18px] text-muted">1</span> } as Label,
      ]),
      ...D.RHO_NAMES.map((_, c): Label => ({ at: [rhoAt(0, c)[0], 4.35, 0], node: <span className="text-body font-semibold text-ink-2">{c + 1}</span> })),
    ],
  },
  {
    section: 4,
    title: "Хүчин зүйлийн шинжилгээ: хүчин зүйлийн тоо",
    caption: "SPSS Scree Plot: хувийн утга, 13 бүрэлдэхүүн  ·  Хүснэгт 2.26. KMO ба Bartlett-ийн тест",
    source: SURVEY,
    original: "/present/scree.png",
    shot: { sway: still, make: screeShape },
    ui: (
      <div className="absolute right-[72px] top-[150px] w-[320px]">
        <Table cols="1fr 92px" size="text-[18px]" head={["Үзүүлэлт", "Утга"]} body={[["KMO", "0.917"], ["Bartlett χ²", "1361.748"], ["df", "78"], ["p", "<0.001"]]} />
        <Fade delay={1.5} className="mt-5 space-y-3 text-[18px] leading-[1.45] text-ink-2"><p>KMO 0.6-аас их, Bartlett-ийн тест ач холбогдолтой тул өгөгдөл тохиромжтой.</p><p>Хувийн утга нь 1-ээс их <b className="text-ink">2</b> хүчин зүйл гарсан. Нийлээд хэлбэлзлийн <b className="text-ink">75.6%</b>‑ийг тайлбарлана.</p></Fade>
      </div>
    ),
    labels: [
      ...[0, 2, 4, 6, 8].map((t): Label => ({ at: [-11.2, SY(t), 0], align: "right", node: <span className="text-subhead tabular text-muted">{t}</span> })),
      ...D.EIGEN.map((_, i): Label => ({ at: [SX(i), -4, 0], node: <span className="text-subhead tabular text-muted">{i + 1}</span> })),
      { at: [SX(0) + 0.55, SY(8.517), 0], align: "left", node: <span className="text-title-2 font-bold text-blue"><Count to={8.517} decimals={3} /></span> },
      { at: [SX(1) + 0.35, SY(1.314) + 0.6, 0], align: "left", node: <span className="text-title-2 font-bold text-orange"><Count to={1.314} decimals={3} /></span> },
      { at: [3.9, SY(1) + 0.35, 0], align: "right", node: <span className="whitespace-nowrap text-body text-red">Хувийн утга = 1</span> },
      { at: [-3, -4.5, 0], node: <span className="whitespace-nowrap text-body text-ink-2">Бүрэлдэхүүний дугаар</span> },
    ],
  },
  {
    section: 4,
    title: "Эргүүлсэн хүчин зүйлийн ачаалал",
    caption: "Хүснэгт 2.27. Эргүүлсэн хүчин зүйлийн ачаалал (PCA, Varimax). 0.40-өөс бага утгыг харуулаагүй",
    source: SURVEY,
    shot: { sway: still, make: loadShape },
    ui: <Reading w={285}><p>Эхний хүчин зүйлд <b>7</b>, хоёр дахь хүчин зүйлд <b>6</b> шалгуур орсон.</p><p>Эргүүлсний дараа эхнийх нь хэлбэлзлийн <b>41.9%</b>, хоёр дахь нь <b>33.8%</b>-ийг тайлбарлана.</p><p>Үйлдвэрлэсэн улс, бусад хэрэглэгчийн сэтгэгдэл хоёр хүчин зүйлд хоёуланд нь ачаалалтай. Өндөр ачаалалтай эхний хүчин зүйлд оруулсан.</p></Reading>,
    labels: [
      { at: [LX[0], 4.25, 0], align: "left", node: <span className="whitespace-nowrap text-body font-semibold text-blue">1. Чанар ба итгэл</span> },
      { at: [LX[1], 4.25, 0], align: "left", w: 215, node: <span className="block text-body font-semibold leading-tight text-orange">2. Үнэ ба хэрэглээний хялбар байдал</span> },
      ...D.LOADINGS.flatMap((d, i): Label[] => [
        { at: [LX[0] - 0.25, LY(i), 0], align: "right", w: 290, node: <span className="text-body">{d.name}</span> },
        ...[0, 1].flatMap((k): Label[] => {
          const v = d.l[k];
          if (!v) return [];
          const main = v === Math.max(d.l[0] ?? 0, d.l[1] ?? 0);
          return [{ at: [LX[k] + v * LEN + 0.15, LY(i), 0], align: "left", node: <span className={`text-body ${main ? "font-bold" : "text-muted"}`}><Count to={v} decimals={3} /></span> }];
        }),
      ]),
    ],
  },
  {
    section: 4,
    title: "Ялгаран гарсан хоёр хүчин зүйл",
    caption: "Хүснэгт 2.27-ийн үр дүн. Бөмбөлгийн эзлэхүүн ачааллыг дагана",
    source: SURVEY,
    shot: { sway: 0.12, make: clusterShape },
    labels: [
      ...[["Чанар ба итгэл", "text-blue", "41.9%"], ["Үнэ ба хэрэглээний хялбар байдал", "text-orange", "33.8%"]].map(([n, c, v], k): Label => ({ at: [k ? 6.2 : -6.2, 0.2, 0], w: 175, node: <><div className={`text-title-3 font-bold leading-tight ${c}`}>{n}</div><div className="mt-1 text-body text-ink-2">{v}</div></> })),
      ...FACTOR_OF.map((f): Label => {
        const [x, y, z] = factorAt(f);
        return { at: [x, y - 0.72, z], w: 165, node: <div className="text-callout leading-tight"><span className="font-medium">{f.name}</span> <span className="tabular text-ink-2">{f.v.toFixed(3)}</span></div> };
      }),
    ],
  },
  {
    section: 4,
    title: "Регрессийн загварын үзүүлэлт",
    caption: "Хүснэгт 2.28. Регрессийн загварын үзүүлэлт",
    source: `${SURVEY}. Гэрэлтсэн хэсэг нь бөмбөрцгийн эзлэхүүний 36.1%`,
    shot: { pivot: [6.6, -0.2, 0], spin: 0.25, make: () => filled([6.6, -0.2, 0], 3.9, 0.361, C.green, mix(C.gray, 0.9)) },
    ui: (
      <div className="absolute left-[72px] top-[132px] w-[560px]">
        <Fade delay={0.3} className="text-[18px] leading-snug text-ink-2">Хамааран хувьсагч: хариу үйлдэл (Асуулт 27, 28-ын дундаж). Нөлөөлөгч хувьсагч: хоёр хүчин зүйлийн оноо, мэдээлэл авах сонирхол.</Fade>
        <div className="mt-3 flex items-end gap-5"><Huge className="!text-[104px] text-green"><Count to={0.361} decimals={3} /></Huge><Fade delay={0.9} className="pb-3 text-title-2 font-semibold"><i>R</i>²</Fade></div>
        <div className="mt-4">
          <Table cols="1fr 150px" size="text-[18px]" head={["Үзүүлэлт", "Утга"]} body={[["R", "0.601"], ["Засварласан R²", "0.341"], ["F (df = 3, 95)", "17.916"], ["Ач холбогдлын түвшин (p)", "<0.001"], ["Оролцогчийн тоо (N)", "99"]]} />
        </div>
      </div>
    ),
    labels: [{ at: [6.6, -4.35, 0], w: 470, node: <span className="text-[18px] leading-snug text-ink-2">Загвар хариу үйлдлийн хэлбэлзлийн 36.1%-ийг тайлбарлана</span> }],
  },
  {
    section: 4,
    title: "Регрессийн коэффициент",
    caption: "Хүснэгт 2.29. Регрессийн коэффициент (Enter, N = 99). Урсгалын нягт β-г дагана",
    source: SURVEY,
    shot: { core: CORE, sway: 0.04, make: flowShape },
    ui: <Fade delay={1.8} className="absolute inset-x-[72px] bottom-[96px] text-center text-[18px]"><span className="text-ink-2">Хариу үйлдэл = 1.971 + 0.068 × Чанар ба итгэл + 0.140 × Үнэ ба хялбар байдал + </span><b className="font-semibold text-green">0.435 × Мэдээлэл авах сонирхол</b></Fade>,
    labels: [
      ...D.COEFS.map((b, i): Label => ({
        at: [SRC_X - 1.3, SRC_Y[i] + 0.35, 0],
        align: "right",
        w: 430,
        node: <><div className={`text-title-2 leading-tight ${b.sig ? "font-bold" : "text-ink-2"}`}>{b.name}</div><div className={`mt-1 text-[32px] font-bold leading-none ${b.sig ? "text-green" : "text-ink-2"}`}>β = <Count to={b.beta} decimals={3} /></div><div className="mt-1.5 text-body tabular text-ink-2">B = {b.b.toFixed(3)} · {b.p} · VIF = {b.vif}</div></>,
      })),
      { at: [CORE[0], -2.95, 0], w: 340, node: <><div className="text-title-2 font-bold leading-tight">Хариу үйлдэл</div><div className="mt-1 text-body text-ink-2">худалдан авах, санал болгох сонирхол</div></> },
    ],
  },

  // ── V ──
  { section: 5, title: "SWOT шинжилгээ", caption: "Хүснэгт 3.1. Компанийн SWOT шинжилгээ", source: "Эх сурвалж: Орчны шинжилгээ, асуулгын үр дүнд үндэслэн судлаачид боловсруулсан", shot: { sway: 0.05, make: letters(D.SWOT_FULL, 1.7) }, labels: quadLabels(D.SWOT_FULL, 1.5) },
  { section: 5, title: "TOWS матриц", caption: "Хүснэгт 3.2. Компанийн TOWS матриц", source: "Эх сурвалж: Хүснэгт 3.1-д үндэслэн судлаачид боловсруулсан", shot: { sway: 0.05, make: letters(D.TOWS_FULL, 1) }, labels: quadLabels(D.TOWS_FULL, 1.55) },
  {
    section: 5,
    title: "Алсын хараа-2050, ТХЗ-той уялдаа",
    caption: "Хүснэгт 3.3. TOWS стратеги ба Алсын хараа-2050, ТХЗ-ын уялдаа",
    source: "Эх сурвалж: Монгол Улсын Их Хурал (2020), United Nations (2015)-д үндэслэн судлаачид боловсруулсан",
    shot: {
      sway: 0.12,
      make: () =>
        compose([
          { at: text("2050", [0, 2.1, 0], 3, 0.9), w: 6, col: mix(C.blue, 1.1), size: 0.85 },
          ...D.POLICY.map((_, i): Group => ({ at: ball([STAGE_X(i), -1, 0], 0.3), w: 0.35, col: i < 3 ? C.teal : C.green })),
          { at: (r) => [(r() - 0.5) * 34, -6.4, -r() * 34 + 6], w: 1.2, col: mix(C.blue, 0.3), size: 0.8 },
        ]),
    },
    labels: D.POLICY.map((x, i) => ({ at: [STAGE_X(i), -1.5, 0], w: 222, node: <><div className={`text-[18px] font-semibold leading-tight ${i < 3 ? "text-teal" : "text-green"}`}>{x.doc}<br />{x.k}</div><div className="mt-1.5 text-body leading-snug">{x.text}</div><div className="mt-1.5 text-body text-ink-2">{x.codes}</div></> })),
  },
  {
    section: 5,
    title: "Хэрэгжүүлэх төлөвлөгөө",
    caption: "Хүснэгт 3.4. Хэрэгжүүлэх төлөвлөгөө",
    source: "Эх сурвалж: Хүснэгт 3.2-т үндэслэн судлаачид боловсруулсан. Хугацаа, зорилтот түвшин, төсвийг компанийн удирдлагатай тохирч тогтооно",
    shot: { sway: 0.05, make: () => compose(backdrop(C.orange)) },
    ui: (
      <div className="absolute left-[72px] right-[72px] top-[128px]">
        <Table cols="24px 1fr 130px 210px 270px" size="text-body" head={["№", "Арга хэмжээ", "Стратеги", "Хариуцах", "Хэмжих үзүүлэлт (одоо)"]} body={[
          ["1", "Эмч, эх барихын мэргэжилтэнтэй хамтарч цувралын найрлага, хэрэглэх үе, баталгааг тайлбарласан контент бэлтгэх", "SO1, SO2, WO1", "Маркетингийн менежер", "Цувралыг мэддэг хүний хувь (28%)"],
          ["2", "Сурталчилгаа хуульд нийцэж буйг шалгах хяналтын хуудас мөрдөх", "ST1, WT3", "Маркетингийн менежер", "Шалгасан контентын хувь"],
          ["3", "Эмийн сангийн шинэ сүлжээнд цувралыг байршуулах", "WO2", "Захирал", "Эмийн сангийн сүлжээний тоо (1)"],
          ["4", "Үе шатны багц, анхны худалдан авалтын урамшууллыг турших", "SO3, ST3, WT2", "Захирал, маркетингийн менежер", "Худалдан авч байсан хүний хувь (16%)"],
          ["5", "Ээжүүдийн сэтгэгдлийг хуваалцаж, сошиалаас худалдан авалт руу шилжсэн хүнийг тоолох", "WO3, WT1", "Маркетингийн менежер, харилцагчийн үйлчилгээ", "Сошиалаас ирж худалдан авсан хүний тоо (хэмждэггүй)"],
        ]} />
      </div>
    ),
  },

  // ── VI ──
  {
    section: 6,
    title: "Дүгнэлт",
    sub: "Судалгааны таван зорилтын хүрээнд",
    shot: { sway: 0.04, make: () => compose([...numerals(5, 3.1, 1.85, -11.4, 1), ...backdrop()]) },
    labels: list([
      <>Гадаад орчинд хэрэгцээний өсөлт боломж, инфляц, төрөлтийн бууралт, өрсөлдөөн аюул болж байна. Албан ёсны эрх, онлайн суваг нь компанийн давуу тал.</>,
      <>Оролцогчдын 78% нь ядрах, сульдах асуудалтай, 49.5% нь витаминаа тогтмол хэрэглэдэг. Эмийн сан (52%) худалдан авалтын гол суваг байна.</>,
      <>Чанарын баталгаажуулалт (4.04) хамгийн чухал шалгуур байна. 13 шалгуур «Чанар ба итгэл», «Үнэ ба хэрэглээний хялбар байдал» гэсэн хоёр хүчин зүйлд нэгдсэн.</>,
      <><b className="text-green">Хариу үйлдэлд зөвхөн мэдээлэл авах сонирхол ач холбогдолтой нөлөөлсөн (β = 0.543).</b> Шалгуурын хоёр хүчин зүйл ач холбогдолгүй. Эхчүүдийн цувралыг 28% нь л мэддэг.</>,
      <>SWOT, TOWS шинжилгээгээр 12 стратеги гаргасан. Гол чиглэл нь эмчтэй хамтарч мэдээлэл хүргэх, эмийн сангийн сувгийг өргөжүүлэх.</>,
    ].map((n, i) => <Item key={i}>{n}</Item>), 3.1, 1.85),
  },
  {
    section: 6,
    title: "Санал зөвлөмж",
    sub: "Компанид",
    shot: { sway: 0.04, make: () => compose([...numerals(4, 2.8, 2.2, -11.4, 1.1), ...backdrop(C.green)]) },
    labels: list(([
      ["Мэдээлэл хүргэх ажлыг нэгдүгээрт тавих", "Эмч, эх барихын мэргэжилтэнтэй хамтарч цувралын найрлага, хэрэглэх үе, чанарын баталгааг тайлбарлах (SO1, SO2, WO1)"],
      ["Эмийн сангийн сувгийг өргөжүүлэх", "Оролцогчдын 52% нь эмийн сангаас худалдан авдаг ч компани нэг сүлжээгээр борлуулж байна (WO2)"],
      ["Урагт нөлөөлөх эсэхэд санаа зовдог 44%-д мэдээлэл өгөх", "Мэдээллийг хуульд нийцүүлж, эмчээр хянуулж гаргах (ST1)"],
      ["Сошиал хуудаснаас ирсэн худалдан авалтыг хэмжих", "Аль суваг үр дүнтэйг тоогоор харах боломжтой болно (WO3)"],
    ]).map(([h, t]) => <Item key={h} h={h}>{t}</Item>), 2.8, 2.2),
  },
  {
    section: 6,
    title: "Судалгааны хязгаарлалт",
    shot: { pivot: [6.1, 0, 0], sway: 0.12, make: sampleShape([6.1, -0.1, 0]) },
    source: "Тооцоолсон түүвэр 384, бодит оролцогч 100",
    ui: (
      <div className="absolute left-[72px] top-[160px] w-[500px] space-y-6">
        {[
          ["Түүврийн хэмжээ", "100 оролцогч, алдааны хязгаар ±9.8%. Тооцоолсон 384‑өөс бага."],
          ["Түүврийн төлөөлөл", "Зорилгот түүвэр. Оролцогчдын 74% нь Улаанбаатарт амьдардаг тул үр дүнг нийт эмэгтэйчүүдэд ерөнхийлөхгүй."],
          ["Өөрийн үнэлгээ", "Хариултууд нь оролцогчдын өөрсдийн үнэлгээ юм."],
          ["Санхүү, зах зээлийн мэдээлэл", "Компанийн санхүүгийн мэдээлэл, Монголын ЭМНБ-ий зах зээлийн эх сурвалжтай тоо олдоогүй."],
        ].map(([h, t], i) => <Fade key={h} delay={0.6 + i * 0.2}><Item h={h}>{t}</Item></Fade>)}
      </div>
    ),
  },
  {
    section: 6,
    title: "Ашигласан материал",
    sub: "Үндсэн эх сурвалж. 29 эх сурвалжийн бүрэн жагсаалтыг тайланд оруулсан",
    shot: { sway: 0.05, make: () => compose(backdrop()) },
    ui: (
      <Fade delay={0.6} className="absolute left-[72px] right-[72px] top-[160px] columns-2 gap-12 text-callout leading-snug text-ink-2 [&_i]:text-ink [&_p]:mb-3.5 [&_p]:break-inside-avoid [&_p]:pl-6 [&_p]:-indent-6">
        <p>Монгол Улсын Их Хурал. (2020). <i>Монгол Улсын урт хугацааны хөгжлийн бодлого «Алсын хараа-2050»</i>.</p>
        <p>Судалгаанд хамрагдсан компани. (2026). <i>Дотоод мэдээлэл</i>.</p>
        <p>Cochran, W. G. (1977). <i>Sampling techniques</i> (3rd ed.). John Wiley & Sons.</p>
        <p>DataReportal. (2025). <i>Digital 2025: Mongolia</i>.</p>
        <p>Johnson, G., Whittington, R., Scholes, K., Angwin, D., & Regnér, P. (2017). <i>Exploring strategy</i> (11th ed.). Pearson.</p>
        <p>Keller, K. L. (1993). Conceptualizing, measuring, and managing customer-based brand equity. <i>Journal of Marketing, 57</i>(1), 1–22.</p>
        <p>Kotler, P., & Keller, K. L. (2016). <i>Marketing management</i> (15th ed.). Pearson.</p>
        <p>Mehrabian, A., & Russell, J. A. (1974). <i>An approach to environmental psychology</i>. MIT Press.</p>
        <p>Mordor Intelligence. (2026b). <i>Prenatal supplements market</i>.</p>
        <p>Nunnally, J. C. (1978). <i>Psychometric theory</i> (2nd ed.). McGraw-Hill.</p>
        <p>UNICEF Mongolia. (2025). <i>Nourishing mothers, nurturing futures</i>.</p>
        <p>United Nations. (2015). <i>Transforming our world: The 2030 Agenda for Sustainable Development</i>.</p>
        <p>World Health Organization. (n.d.). <i>Daily iron and folic acid supplementation during pregnancy</i>.</p>
      </Fade>
    ),
  },
  {
    section: 0,
    shot: { ...opening },
    ui: (
      <div className="absolute inset-y-0 left-[72px] flex w-[560px] flex-col justify-center">
        <Words className="text-[58px] font-bold leading-[1.1] tracking-tight">Анхаарал хандуулсанд баярлалаа</Words>
        <Fade delay={1.2} className="mt-5 text-title-2 text-ink-2">Асуулт, хариулт</Fade>
      </div>
    ),
  },
];
