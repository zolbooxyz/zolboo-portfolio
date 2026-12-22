"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Minus } from "lucide-react";
import type { ReactNode } from "react";
import Widget, { WidgetTitle } from "@/components/Widget";
import { motionTokens } from "@/lib/motion";
import * as D from "@/lib/defense";

// One idea per slide. Authored for a 1280-wide stage that Deck scales to the
// projector; below md the same markup stacks and scrolls.

const Tile = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-tile bg-inset p-4 ${className}`}>{children}</div>
);

function Bars({ data, max, unit = "", tint = "bg-tint", dense = false }: { data: D.Bar[]; max: number; unit?: string; tint?: string; dense?: boolean }) {
  return (
    <div className={dense ? "space-y-0.5" : "space-y-4"}>
      {data.map((d, i) => (
        <div key={d.label} className="grid grid-cols-[9.5rem_1fr_3.2rem] items-center gap-3 md:grid-cols-[15rem_1fr_4rem]">
          <span className={`text-body ${d.hi ? "font-semibold" : "text-ink-2"}`}>{d.label}</span>
          <span className={`overflow-hidden rounded-full bg-fill/20 ${dense ? "h-3" : "h-4"}`}>
            <motion.span
              className={`block h-full rounded-full ${d.hi ? tint : "bg-gray/70"}`}
              initial={{ width: 0 }}
              animate={{ width: `${(d.value / max) * 100}%` }}
              transition={{ ...motionTokens.reveal, delay: 0.15 + i * 0.04 }}
            />
          </span>
          <span className={`tabular text-right text-title-3 ${d.hi ? "font-bold" : "font-medium"}`}>{d.shown ?? d.value}{unit}</span>
        </div>
      ))}
    </div>
  );
}

const Matrix = ({ data }: { data: typeof D.SWOT }) => (
  <div className="grid gap-4 md:grid-cols-2">
    {data.map((q, i) => (
      <Widget key={q.k} index={i} className="p-5">
        <div className={`flex items-baseline gap-3 ${q.tint}`}>
          <span className="text-title-1 font-bold">{q.k}</span>
          <span className="text-body font-semibold">{q.name}</span>
        </div>
        <ul className="mt-3 space-y-2 text-title-3 leading-snug">
          {q.items.map((x) => <li key={x}>{x}</li>)}
        </ul>
      </Widget>
    ))}
  </div>
);

export type Slide = { section: number; title?: string; source?: string; note?: string; body: ReactNode };
export const SECTIONS = ["Эхлэл", "Алхам 1", "Алхам 2", "Алхам 3", "Дүгнэлт"];

export const SLIDES: Slide[] = [
  {
    section: 0,
    body: (
      <div>
        <div className="text-title-3 font-semibold text-tint">BAM700 · Бизнесийн шинжилгээний аргууд</div>
        <h1 className="mt-5 max-w-[1080px] text-large-title font-bold leading-[1.1] tracking-tight md:text-6xl md:leading-[1.1]">
          Витамин импортлогч компанийн эхчүүдийн цувралын хэрэглэгчийн худалдан авах зан төлөв
        </h1>
        <div className="mt-12 grid max-w-2xl grid-cols-2 gap-3">
          {D.MEMBERS.map((m, i) => (
            <Widget key={m} index={i} className="px-4 py-5 text-center text-body font-semibold">{m}</Widget>
          ))}
        </div>
        <p className="mt-8 text-title-3 text-ink-2">ШУТИС, 2026</p>
      </div>
    ),
  },
  {
    section: 0,
    title: "Тулгамдсан асуудал",
    source: "Компанийн дотоод мэдээлэл, вэбсайт (2026)",
    body: (
      <div className="grid gap-4 md:grid-cols-3">
        <Widget className="p-7">
          <WidgetTitle tint="text-orange">Эмийн сан</WidgetTitle>
          <div className="mt-8 text-7xl font-bold tabular">1</div>
          <p className="mt-3 text-title-2 font-semibold">сүлжээ</p>
          <p className="mt-6 text-title-3 leading-snug text-ink-2">Зөвхөн нэг сүлжээгээр борлуулдаг.</p>
        </Widget>
        <Widget index={1} className="p-7">
          <WidgetTitle tint="text-blue">Сошиал суваг</WidgetTitle>
          <div className="mt-8 text-5xl font-bold tabular">≈70,000</div>
          <p className="mt-1 text-title-3 text-ink-2">Facebook дагагч, ойролцоогоор</p>
          <div className="mt-5 text-5xl font-bold tabular">≈4,800</div>
          <p className="mt-1 text-title-3 text-ink-2">вэбсайтаар худалдан авсан хүн</p>
          <p className="mt-5 text-title-3 leading-snug">Сошиалаас хэд нь ирснийг хэмждэггүй.</p>
        </Widget>
        <Widget index={2} className="p-7">
          <WidgetTitle tint="text-pink">Хэрэглэгч</WidgetTitle>
          <div className="mt-8 text-7xl font-bold tabular">0</div>
          <p className="mt-3 text-title-2 font-semibold">судалгаа</p>
          <p className="mt-6 text-title-3 leading-snug text-ink-2">Эхчүүдийн цувралын хэрэглэгчийг өмнө нь судалж байгаагүй.</p>
        </Widget>
      </div>
    ),
  },
  {
    section: 0,
    title: "Судалгааны зорилго",
    body: (
      <div>
        <Widget className="p-7 text-title-1 font-semibold leading-snug">
          Эхчүүдийн цувралын хэрэглэгчийн худалдан авах зан төлөвийг тодорхойлж, маркетинг, борлуулалтын санал гаргах
        </Widget>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            ["Алхам 1", "Орчны шинжилгээ", "PESTEL, дотоод орчин", "text-green"],
            ["Алхам 2", "Асуулга, SPSS", "100 оролцогч", "text-blue"],
            ["Алхам 3", "Стратеги", "SWOT, TOWS, Алсын хараа 2050, ТХЗ", "text-orange"],
          ].map(([k, h, p, c], i) => (
            <Widget key={k} index={i + 1} className="p-7">
              <div className={`text-title-3 font-semibold ${c}`}>{k}</div>
              <div className="mt-4 text-title-1 font-bold">{h}</div>
              <p className="mt-2 text-title-3 leading-snug text-ink-2">{p}</p>
            </Widget>
          ))}
        </div>
        <p className="mt-6 text-title-3 text-ink-2">Зорилтот бүлэг: жирэмслэхээр төлөвлөж буй, жирэмсэн, хөхүүл эмэгтэйчүүд</p>
      </div>
    ),
  },
  {
    section: 1,
    title: "PESTEL шинжилгээ",
    source: "UNICEF Mongolia (2025), Монголбанк (2026), ikon.mn (2026), DataReportal (2025), World Bank, Эрүүл мэндийн сайд (2025)",
    body: (
      <div className="grid gap-4 md:grid-cols-3">
        {D.PESTEL.map((p, i) => (
          <Widget key={p.name} index={i} className="p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="text-title-3 font-semibold"><span className="text-green">{p.k}</span> · {p.name}</span>
              <span className={`rounded-full bg-fill/20 px-3 py-1 text-subhead font-semibold ${p.kind === "Боломж" ? "text-green" : p.kind === "Аюул" ? "text-red" : "text-orange"}`}>{p.kind}</span>
            </div>
            <div className="mt-5 text-4xl font-bold tabular tracking-tight">{p.big}</div>
            <p className="mt-3 text-title-3 leading-snug text-ink-2">{p.text}</p>
          </Widget>
        ))}
      </div>
    ),
  },
  {
    section: 1,
    title: "Дотоод орчин",
    source: "Компанийн дотоод мэдээлэл, вэбсайт (2026)",
    body: (
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { h: "Давуу тал", items: D.STRONG, c: "text-green", Icon: Check },
          { h: "Сул тал", items: D.WEAK, c: "text-red", Icon: Minus },
        ].map(({ h, items, c, Icon }, i) => (
          <Widget key={h} index={i} className="p-7">
            <div className={`text-title-2 font-bold ${c}`}>{h}</div>
            <ul className="mt-6 space-y-5">
              {items.map((x) => (
                <li key={x} className="flex gap-3 text-title-2 leading-snug">
                  <Icon size={24} strokeWidth={3} className={`mt-1 shrink-0 ${c}`} aria-hidden /> {x}
                </li>
              ))}
            </ul>
          </Widget>
        ))}
      </div>
    ),
  },
  {
    section: 2,
    title: "Асуулгад 100 эмэгтэй оролцсон",
    source: "Судалгааны асуулга, 2026 оны 12-р сарын 3–8. Cochran (1977)",
    body: (
      <div className="grid gap-4 md:grid-cols-[1fr_1.25fr]">
        <Widget className="p-6">
          <WidgetTitle tint="text-pink">Цэг бүр нэг оролцогч</WidgetTitle>
          <div className="mx-auto mt-5 grid max-w-[350px] grid-cols-10 gap-2">
            {Array.from({ length: 100 }, (_, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ ...motionTokens.gentle, delay: i * 0.006 }}
                className={`aspect-square rounded-full ${i < 34 ? "bg-pink" : i < 74 ? "bg-purple" : "bg-gray"}`}
              />
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-body">
            {[["bg-pink", "Жирэмсэн 34"], ["bg-purple", "Хөхүүл 40"], ["bg-gray", "Төлөвлөж буй 26"]].map(([c, l]) => (
              <span key={l} className="flex items-center gap-2"><span className={`h-3 w-3 rounded-full ${c}`} />{l}</span>
            ))}
          </div>
        </Widget>
        <div className="grid gap-4">
          <div className="grid grid-cols-2 gap-4">
            {[["29", "асуулт"], ["13", "шалгуур (1–5 оноо)"]].map(([v, l], i) => (
              <Widget key={l} index={i + 1} className="px-6 py-4">
                <div className="text-5xl font-bold tabular">{v}</div>
                <p className="mt-2 text-title-3 text-ink-2">{l}</p>
              </Widget>
            ))}
          </div>
          <Widget index={3} className="px-6 py-4">
            <div className="text-title-3 font-semibold text-tint">5 бүлэг</div>
            <ol className="mt-2 space-y-0.5 text-title-3">
              {D.GROUPS.map((g, i) => <li key={g}><span className="mr-3 tabular text-muted">{i + 1}</span>{g}</li>)}
            </ol>
          </Widget>
          <Widget index={4} className="px-6 py-4 text-title-3 leading-snug">
            Тооцоолсон түүвэр 384, бодит 100. Алдааны хязгаар <b>±9.8%</b>
          </Widget>
        </div>
      </div>
    ),
  },
  {
    section: 2,
    title: "78% нь ядрах, сульдах асуудалтай",
    source: "SPSS Multiple Response, Асуулт 7, N = 100. Олон сонголттой тул нийлбэр 100%-иас их",
    body: (
      <Widget className="p-8">
        <WidgetTitle tint="text-pink" right="оролцогчдын %">Тулгарч буй асуудал</WidgetTitle>
        <div className="mt-7"><Bars data={D.PROBLEMS} max={100} unit="%" tint="bg-pink" /></div>
      </Widget>
    ),
  },
  {
    section: 2,
    title: "Эмчээс мэдээлэл авч, эмийн сангаас худалдан авдаг",
    source: "Судалгааны асуулга, SPSS боловсруулалт (2026)",
    body: (
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { h: "Мэдээллийн эх сурвалж", r: "олон сонголттой, %", d: D.SOURCES, t: "text-blue", b: "bg-blue" },
          { h: "Худалдан авдаг газар", r: "%", d: D.PLACES, t: "text-green", b: "bg-green" },
        ].map((x, i) => (
          <Widget key={x.h} index={i} className="p-7">
            <WidgetTitle tint={x.t} right={x.r}>{x.h}</WidgetTitle>
            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-6xl font-bold tabular">{x.d[0].value}%</span>
              <span className="text-title-2 font-semibold">{x.d[0].label}</span>
            </div>
            <div className="mt-7 space-y-3">
              {x.d.slice(1).map((d, k) => (
                <div key={d.label} className="grid grid-cols-[9.5rem_1fr_3rem] items-center gap-3 md:grid-cols-[12.5rem_1fr_3rem]">
                  <span className="text-body text-ink-2">{d.label}</span>
                  <span className="h-3 overflow-hidden rounded-full bg-fill/20">
                    <motion.span className="block h-full rounded-full bg-gray/70" initial={{ width: 0 }} animate={{ width: `${d.value}%` }} transition={{ ...motionTokens.reveal, delay: 0.2 + k * 0.05 }} />
                  </span>
                  <span className="tabular text-right text-body font-medium">{d.value}%</span>
                </div>
              ))}
            </div>
          </Widget>
        ))}
      </div>
    ),
  },
  {
    section: 2,
    title: "Чанарын баталгаа хамгийн өндөр оноо авсан",
    source: "SPSS Descriptives, N = 100. 1 = огт чухал биш, 5 = маш чухал",
    body: (
      <Widget className="px-8 py-5">
        <WidgetTitle tint="text-blue" right="дундаж оноо, 5-аас">13 шалгуур</WidgetTitle>
        <div className="mt-4"><Bars data={D.CRITERIA} max={5} tint="bg-blue" dense /></div>
      </Widget>
    ),
  },
  {
    section: 2,
    title: "100 хүнээс 16 нь эхчүүдийн цувралыг худалдаж авсан",
    source: "Судалгааны асуулга, SPSS Frequencies, N = 100",
    body: (
      <Widget className="space-y-7 p-8">
        {D.FUNNEL.map((f, i) => (
          <div key={f.label}>
            <div className="flex items-baseline gap-4">
              <span className="text-5xl font-bold tabular">{f.value}%</span>
              <span className="text-title-2 font-medium">{f.label}</span>
            </div>
            <div className="mt-3 h-8 overflow-hidden rounded-full bg-fill/20">
              <motion.div className={`h-full rounded-full ${f.tint}`} initial={{ width: 0 }} animate={{ width: `${f.value}%` }} transition={{ ...motionTokens.reveal, delay: 0.2 + i * 0.25 }} />
            </div>
          </div>
        ))}
      </Widget>
    ),
  },
  {
    section: 2,
    title: "Асуултууд найдвартай хэмжсэн",
    source: "SPSS Reliability Analysis (2026), Nunnally (1978), Mehrabian, Russell (1974)",
    body: (
      <div>
        <div className="grid gap-4 md:grid-cols-4">
          {D.ALPHA.map((x, i) => (
            <Widget key={x.a} index={i} className="p-6">
              <div className="text-subhead font-semibold text-tint">Cronbach α</div>
              <div className="mt-4 text-5xl font-bold tabular">{x.a}</div>
              <div className="mt-5 text-title-3 font-semibold leading-snug">{x.name}</div>
              <div className="mt-1 text-body text-ink-2">{x.n}</div>
            </Widget>
          ))}
        </div>
        <p className="mt-5 text-title-2 font-medium">Бүгд 0.7-оос их. Бүлэг доторх асуултууд нэг зүйлийг хэмжиж байна.</p>
        <Widget index={4} className="mt-6 p-6">
          <WidgetTitle tint="text-purple">Судалгааны загвар (SOR)</WidgetTitle>
          <div className="mt-4 grid items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {[["Өдөөгч", "13 шалгуур"], ["Дотоод хандлага", "Мэдээлэл авах сонирхол"], ["Хариу үйлдэл", "Худалдан авах, санал болгох сонирхол"]].map(([h, p], i) => [
              i > 0 && <ArrowRight key={`a${h}`} className="mx-auto rotate-90 text-muted md:rotate-0" aria-hidden />,
              <Tile key={h} className="h-full"><div className="text-title-3 font-semibold">{h}</div><div className="mt-1 text-body text-ink-2">{p}</div></Tile>,
            ])}
          </div>
        </Widget>
      </div>
    ),
  },
  {
    section: 2,
    title: "13 шалгуур 2 хүчин зүйлд нэгдсэн",
    source: "SPSS Factor Analysis, Principal Components, Varimax, N = 100",
    body: (
      <div>
        <div className="grid gap-4 md:grid-cols-2">
          {D.FACTORS.map((f, i) => (
            <Widget key={f.name} index={i} className="p-7">
              <div className="text-body font-semibold text-muted">Хүчин зүйл {i + 1}</div>
              <div className={`mt-1 text-title-1 font-bold leading-tight ${f.tint}`}>{f.name}</div>
              <div className="mt-5 flex flex-wrap gap-2">
                {f.items.map((x) => <span key={x} className="rounded-full bg-inset px-4 py-2 text-body">{x}</span>)}
              </div>
            </Widget>
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {[[".917", "KMO. Өгөгдөл энэ шинжилгээнд тохиромжтой"], ["75.6%", "2 хүчин зүйлийн тайлбарласан нийт хэлбэлзэл"]].map(([v, l], i) => (
            <Widget key={v} index={i + 2} className="flex items-center gap-6 p-6">
              <span className="text-5xl font-bold tabular">{v}</span>
              <span className="text-title-3 leading-snug text-ink-2">{l}</span>
            </Widget>
          ))}
        </div>
      </div>
    ),
  },
  {
    section: 2,
    title: "Зөвхөн мэдээлэл авах сонирхол ач холбогдолтой",
    source: "SPSS Linear Regression (Enter), N = 99, F(3, 95) = 17.916, p < .001",
    body: (
      <div className="grid gap-4 md:grid-cols-[1.9fr_1fr]">
        <Widget className="p-8">
          <WidgetTitle tint="text-green" right="стандартчилсан β">Худалдан авах, санал болгох сонирхолд нөлөөлөх нь</WidgetTitle>
          <div className="mt-6 space-y-7">
            {D.BETAS.map((x, i) => (
              <div key={x.name}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className={`text-title-2 ${x.sig ? "font-bold" : "text-ink-2"}`}>{x.name}</span>
                  <span className={`text-title-1 tabular ${x.sig ? "font-bold" : "text-ink-2"}`}>{x.b.toFixed(3).slice(1)}</span>
                </div>
                <div className="mt-3 h-5 overflow-hidden rounded-full bg-fill/20">
                  <motion.div className={`h-full rounded-full ${x.sig ? "bg-green" : "bg-gray/70"}`} initial={{ width: 0 }} animate={{ width: `${(x.b / 0.6) * 100}%` }} transition={{ ...motionTokens.reveal, delay: 0.2 + i * 0.15 }} />
                </div>
                <div className="mt-2 text-body text-ink-2">{x.p}, {x.sig ? "ач холбогдолтой" : "ач холбогдолгүй"}</div>
              </div>
            ))}
          </div>
        </Widget>
        <Widget index={1} className="p-8">
          <div className="text-title-3 font-semibold text-tint">R²</div>
          <div className="mt-6 text-7xl font-bold tabular">.361</div>
          <p className="mt-6 text-title-2 leading-snug">Загвар хариу үйлдлийн хэлбэлзлийн 36.1%-ийг тайлбарлаж байна.</p>
        </Widget>
      </div>
    ),
  },
  { section: 3, title: "SWOT шинжилгээ", source: "Алхам 1, 2-ын баримтад үндэслэн судлаачид боловсруулсан", body: <Matrix data={D.SWOT} /> },
  { section: 3, title: "TOWS стратеги", source: "SWOT шинжилгээнд үндэслэн судлаачид боловсруулсан", body: <Matrix data={D.TOWS} /> },
  {
    section: 3,
    title: "Алсын хараа 2050 ба ТХЗ-той уялдах нь",
    source: "Монгол Улсын Их Хурал (2020), United Nations (2015)",
    body: (
      <div className="grid gap-4 md:grid-cols-2">
        {D.GOALS.map((g, i) => (
          <Widget key={g.group} index={i} className="p-7">
            <div className={`text-title-2 font-bold ${g.tint}`}>{g.group}</div>
            <div className="mt-5 space-y-4">
              {g.items.map((x) => (
                <Tile key={x.k} className="p-5">
                  <div className="text-title-3 font-bold">Зорилт {x.k}</div>
                  <p className="mt-2 text-title-3 leading-snug">{x.text}</p>
                  <p className="mt-3 text-body text-ink-2">Стратеги: {x.codes}</p>
                </Tile>
              ))}
            </div>
          </Widget>
        ))}
      </div>
    ),
  },
  {
    section: 4,
    title: "Дүгнэлт",
    body: (
      <div className="grid gap-4 md:grid-cols-2">
        <Widget className="p-8">
          <WidgetTitle tint="text-blue">Юуг чухалчилдаг вэ?</WidgetTitle>
          <div className="mt-6 text-4xl font-bold">Чанар</div>
          <p className="mt-4 text-title-2 leading-snug text-ink-2">Чанарын баталгаа 13 шалгуураас хамгийн өндөр, 4.04 оноо авсан.</p>
        </Widget>
        <Widget index={1} className="p-8">
          <WidgetTitle tint="text-green">Худалдан авах сонирхолд юу нөлөөлдөг вэ?</WidgetTitle>
          <div className="mt-6 text-4xl font-bold">Мэдээлэл авах сонирхол</div>
          <p className="mt-4 text-title-2 leading-snug text-ink-2">Регрессийн загварт ганцаараа ач холбогдолтой гарсан, β = .543.</p>
        </Widget>
        <Widget index={2} className="p-8 md:col-span-2">
          <p className="text-title-1 font-semibold leading-snug">
            Хэрэглэгч чанарыг чухалчилдаг ч худалдан авах сонирхолд нь мэдээлэл авах сонирхол нөлөөлж байна. Гэтэл эхчүүдийн цувралыг 28% нь л сонссон.
          </p>
        </Widget>
      </div>
    ),
  },
  {
    section: 4,
    title: "Санал",
    note: "Хязгаарлалт: 100 оролцогч, ±9.8%, санамсаргүй бус түүвэр, 74% нь Улаанбаатарт амьдардаг",
    body: (
      <div>
        <Widget className="divide-y divide-line/40 px-8 py-3">
          {D.ADVICE.map((a, i) => (
            <div key={a} className="flex items-center gap-6 py-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-tint text-title-3 font-bold text-white">{i + 1}</span>
              <span className="text-title-2 font-medium leading-snug">{a}</span>
            </div>
          ))}
        </Widget>
        <p className="mt-9 text-title-1 font-bold">Анхаарал хандуулсанд баярлалаа.</p>
      </div>
    ),
  },
];
