"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Widget, { WidgetTitle } from "@/components/Widget";
import { SURVEY_POINTS } from "@/lib/surveyData";
import { motionTokens } from "@/lib/motion";
import { useLang } from "@/lib/LanguageContext";
import type { Bi } from "@/lib/site";

// Scrollytelling data story for the survey case study. 100 respondents as
// dots: who answered → 13 questions collapse to 2 factors → who would buy →
// where *you* would land, using the real SPSS regression.
// FACTS: every number below is from the SPSS output (04_factor, 06_corr_regression).

const L = (mn: string, en: string): Bi => ({ mn, en });

// Official SPSS coefficients (dependent: purchase interest if a doctor approves, 1–5)
const B = { const: 0.92, quality: 0.362, convenience: -0.116, info: 0.481, income: 0.01 };
const INCOME_MEAN = 3.51; // sample mean of valid income codes
const predict = (q: number, c: number, info: number) =>
  Math.min(5, Math.max(1, B.const + B.quality * q + B.convenience * c + B.info * info + B.income * INCOME_MEAN));

const COPY = {
  title: L("Өгөгдлийн түүх", "The data story"),
  hint: L("Доош гүйлгээрэй", "Scroll through"),
  axisX: L("Чанар ба итгэл →", "Quality & trust →"),
  axisY: L("Тав тух ба үнэ →", "Convenience & price →"),
  you: L("Та", "You"),
  steps: [
    {
      h: L("100 эх хариулсан", "100 mothers answered"),
      p: L(
        "Цэг бүр нэг хариулагч. Жирэмсэн 34, хөхүүл 40, бусад 26 эх витамин сонгохдоо юуг чухалчилдаг, юу нь худалдан авалтад нөлөөлдгийг асуусан.",
        "Each dot is one respondent: 34 pregnant, 40 nursing, 26 other. We asked what matters when choosing supplements, and what drives buying.",
      ),
    },
    {
      h: L("13 асуулт → 2 хүчин зүйл", "13 questions → 2 factors"),
      p: L(
        "“Юу чухал вэ” гэсэн 13 асуултыг фактор шинжилгээгээр хоёр бүлэгт нэгтгэсэн: чанар ба итгэл (аюулгүй байдал, найрлага, эмчийн зөвлөмж…), тав тух ба үнэ (савлагаа, хүртээмж, амт, үнэ…). Хоёр фактор нийт хэлбэлзлийн 75.6%-ийг тайлбарлана.",
        "Factor analysis folded 13 “what matters” questions into two: quality & trust (safety, ingredients, doctor's advice…) and convenience & price (packaging, access, taste, price…). Together they explain 75.6% of the variance.",
      ),
    },
    {
      h: L("Хэн худалдаж авах вэ?", "Who would buy?"),
      p: L(
        "Өнгө нь “эмч зөвшөөрвөл худалдаж авах” сонирхол. 99-өөс 61 нь сонирхолтой. Регрессээр хамгийн хүчтэй нөлөө нь брэндийн мэдээлэл авах сонирхол, дараа нь чанарт өгөх ач холбогдол. Тав тух, үнэ статистикийн хувьд нөлөөгүй гарсан.",
        "Colour = interest in buying if a doctor approves. 61 of 99 are interested. In the regression the strongest driver is interest in the brand's information, then how much quality matters. Convenience and price had no significant effect.",
      ),
    },
    {
      h: L("Таны цэг", "Your dot"),
      p: L(
        "Гурван асуултад хариулбал жинхэнэ регрессийн загвараар таны сонирхлыг таамаглаад, өгөгдөл дотор хаана байрлахыг харуулна.",
        "Answer three questions: the real regression model predicts your interest and places you among the respondents.",
      ),
    },
  ],
  betas: [
    { k: L("Мэдээлэл авах сонирхол", "Interest in info"), b: 0.549, sig: true },
    { k: L("Чанар ба итгэл", "Quality & trust"), b: 0.312, sig: true },
    { k: L("Брэндийг сонссон", "Heard of brand"), b: 0.082, sig: false },
    { k: L("Орлого", "Income"), b: 0.01, sig: false },
    { k: L("Тав тух ба үнэ", "Convenience & price"), b: -0.092, sig: false },
  ],
  sliders: [
    { key: "q", l: L("Чанар, аюулгүй байдал танд хэр чухал вэ?", "How much do quality & safety matter to you?") },
    { key: "c", l: L("Үнэ, хялбар байдал хэр чухал вэ?", "How much do price & convenience matter?") },
    { key: "i", l: L("Брэндийн мэдээлэл авах сонирхол?", "Interest in the brand's info?") },
  ],
  predicted: L("Таамагласан сонирхол", "Predicted interest"),
  caveat: L(
    "R² = .443: загвар сонирхлын 44%-ийг л тайлбарлана. Брэндийг сонсоогүй, орлого дундаж гэж үзсэн. Энэ бол чиг хандлага, шүүлт биш.",
    "R² = .443: the model explains 44% of interest. Assumes you haven't heard of the brand and average income. A tendency, not a verdict.",
  ),
};

// chart geometry
const S = 400;
const PAD = 44;
const sx = (v: number) => PAD + ((v - 1) / 4) * (S - PAD * 1.5);
const sy = (v: number) => S - PAD - ((v - 1) / 4) * (S - PAD * 1.5);
// deterministic jitter so identical answers don't stack
const jit = (i: number, k: number) => (((i * 9301 + k * 49297) % 233280) / 233280 - 0.5) * 10;

const GROUP_FILL = { 1: "fill-pink", 2: "fill-purple", 3: "fill-gray" } as const;
const buyFill = (b: number) =>
  b >= 5 ? "fill-green" : b === 4 ? "fill-green/55" : b === 3 ? "fill-yellow" : b > 0 ? "fill-red" : "fill-gray/30";

export default function SurveyStory() {
  const { t } = useLang();
  const [step, setStep] = useState(0);
  const [me, setMe] = useState({ q: 4, c: 3, i: 3 });
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setStep(Number((e.target as HTMLElement).dataset.step))),
      // mobile: the pinned chart covers the top, so read steps lower down
      { rootMargin: window.matchMedia("(min-width: 768px)").matches ? "-45% 0px -45% 0px" : "-62% 0px -20% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const scatter = step >= 1;
  const score = predict(me.q, me.c, me.i);

  return (
    <Widget index={3} className="mt-4 overflow-visible p-5 md:p-7">
      <WidgetTitle tint="text-pink" right={t(COPY.hint)}>
        {t(COPY.title)}
      </WidgetTitle>

      <div className="mt-5 grid gap-6 md:grid-cols-[1.15fr_1fr]">
        {/* sticky chart */}
        <div className="sticky top-[4.5rem] z-10 self-start rounded-tile bg-inset p-2 shadow-overlay max-md:mx-auto max-md:w-[64%] md:top-24 md:shadow-none">
          <svg viewBox={`0 0 ${S} ${S}`} className="h-auto w-full" role="img" aria-label={t(COPY.steps[step].h)}>
            {/* axes */}
            <motion.g initial={false} animate={{ opacity: scatter ? 1 : 0 }} transition={motionTokens.fade} className="text-muted">
              {[1, 2, 3, 4, 5].map((v) => (
                <g key={v}>
                  <line x1={sx(v)} x2={sx(v)} y1={sy(1)} y2={sy(5)} stroke="currentColor" strokeOpacity={0.15} />
                  <line x1={sx(1)} x2={sx(5)} y1={sy(v)} y2={sy(v)} stroke="currentColor" strokeOpacity={0.15} />
                  <text x={sx(v)} y={S - PAD + 18} textAnchor="middle" fontSize={11} className="fill-muted">{v}</text>
                  <text x={PAD - 14} y={sy(v) + 4} textAnchor="middle" fontSize={11} className="fill-muted">{v}</text>
                </g>
              ))}
              <text x={sx(3)} y={S - 6} textAnchor="middle" fontSize={13} className="fill-ink-2 font-semibold">{t(COPY.axisX)}</text>
              <text transform={`translate(12 ${sy(3)}) rotate(-90)`} textAnchor="middle" fontSize={13} className="fill-ink-2 font-semibold">
                {t(COPY.axisY)}
              </text>
            </motion.g>

            {SURVEY_POINTS.map(([q, c, buy, g], i) => {
              const gx = PAD + (i % 10) * ((S - PAD * 1.5) / 9);
              const gy = PAD * 0.6 + Math.floor(i / 10) * ((S - PAD * 1.6) / 9);
              const x = scatter ? sx(q) + jit(i, 1) : gx;
              const y = scatter ? sy(c) + jit(i, 2) : gy;
              const fill = step === 0 ? GROUP_FILL[g] : step === 1 ? "fill-tint/70" : buyFill(buy);
              return (
                <motion.circle
                  key={i}
                  initial={false}
                  animate={{ cx: x, cy: y, opacity: step === 3 ? 0.55 : 1 }}
                  transition={{ ...motionTokens.gentle, delay: (i % 25) * 0.008 }}
                  r={step === 0 ? 8 : 5.5}
                  className={`${fill} transition-colors duration-500`}
                />
              );
            })}

            {/* the visitor */}
            {step === 3 && (
              <motion.g
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1, x: sx(me.q), y: sy(me.c) }}
                transition={motionTokens.snappy}
              >
                <circle r={16} className="fill-tint/20" />
                <circle r={8} className="fill-tint stroke-widget" strokeWidth={3} />
                <text y={-22} textAnchor="middle" fontSize={13} className="fill-tint font-bold">{t(COPY.you)}</text>
              </motion.g>
            )}
          </svg>
        </div>

        {/* steps */}
        <div>
          {COPY.steps.map((s, i) => (
            <div
              key={i}
              data-step={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={`flex min-h-[60vh] flex-col justify-center py-6 transition-opacity duration-500 ${step === i ? "opacity-100" : "opacity-40"}`}
            >
              <div className="tabular text-footnote font-semibold text-muted">{String(i + 1).padStart(2, "0")}</div>
              <h3 className="mt-1 text-title-2 font-bold tracking-tight">{t(s.h)}</h3>
              <p className="mt-2 text-callout leading-relaxed text-ink-2">{t(s.p)}</p>

              {i === 0 && (
                <div className="mt-4 flex flex-wrap gap-3 text-footnote text-ink-2">
                  {[
                    { c: "bg-pink", l: L("Жирэмсэн · 34", "Pregnant · 34") },
                    { c: "bg-purple", l: L("Хөхүүл · 40", "Nursing · 40") },
                    { c: "bg-gray", l: L("Бусад · 26", "Other · 26") },
                  ].map((x) => (
                    <span key={x.c} className="flex items-center gap-1.5">
                      <span className={`h-2.5 w-2.5 rounded-full ${x.c}`} /> {t(x.l)}
                    </span>
                  ))}
                </div>
              )}

              {i === 1 && (
                <div className="mt-4 flex gap-6">
                  {[
                    { v: ".917", l: "KMO" },
                    { v: ".953", l: L("α · чанар", "α · quality") },
                    { v: ".906", l: L("α · тав тух", "α · convenience") },
                  ].map((x) => (
                    <div key={x.v}>
                      <div className="tabular text-title-2 font-bold leading-none">{x.v}</div>
                      <div className="mt-1 text-caption-1 text-muted">{t(x.l)}</div>
                    </div>
                  ))}
                </div>
              )}

              {i === 2 && (
                <div className="mt-4 space-y-1.5">
                  <div className="mb-3 flex flex-wrap gap-3 text-footnote text-ink-2">
                    {[
                      { c: "bg-green", l: L("5 · маш сонирхолтой", "5 · very keen") },
                      { c: "bg-green/55", l: L("4", "4") },
                      { c: "bg-yellow", l: L("3 · дунд", "3 · neutral") },
                      { c: "bg-red", l: L("1–2", "1–2") },
                    ].map((x) => (
                      <span key={x.c} className="flex items-center gap-1.5">
                        <span className={`h-2.5 w-2.5 rounded-full ${x.c}`} /> {t(x.l)}
                      </span>
                    ))}
                  </div>
                  {COPY.betas.map((x) => (
                    <div key={x.k.en} className="grid grid-cols-[11rem_1fr_3rem] items-center gap-2 text-footnote">
                      <span className="truncate text-ink-2">{t(x.k)}</span>
                      <span className="h-2 overflow-hidden rounded-full bg-fill/20">
                        <span
                          className={`block h-full rounded-full ${x.sig ? "bg-green" : "bg-gray/60"}`}
                          style={{ width: `${(Math.abs(x.b) / 0.549) * 100}%` }}
                        />
                      </span>
                      <span className={`tabular text-right ${x.sig ? "font-semibold" : "text-muted"}`}>
                        {x.b.toFixed(3).replace("0.", ".")}
                      </span>
                    </div>
                  ))}
                  <div className="pt-1 text-caption-1 text-muted">β · R² = .443 · n = 94</div>
                </div>
              )}

              {i === 3 && (
                <div className="mt-4 space-y-4">
                  {COPY.sliders.map((sl) => (
                    <label key={sl.key} className="block">
                      <span className="flex justify-between text-subhead">
                        {t(sl.l)}
                        <span className="tabular font-semibold text-tint">{me[sl.key as keyof typeof me]}</span>
                      </span>
                      <input
                        type="range"
                        min={1}
                        max={5}
                        step={1}
                        value={me[sl.key as keyof typeof me]}
                        onChange={(e) => setMe((m) => ({ ...m, [sl.key]: Number(e.target.value) }))}
                        className="mt-2 w-full accent-tint"
                      />
                    </label>
                  ))}
                  <div className="rounded-tile bg-inset p-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-subhead font-medium">{t(COPY.predicted)}</span>
                      <span className="tabular text-title-1 font-bold">
                        {score.toFixed(1)}
                        <span className="text-subhead font-medium text-muted"> / 5</span>
                      </span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-fill/20">
                      <motion.div
                        className="h-full rounded-full bg-tint"
                        animate={{ width: `${((score - 1) / 4) * 100}%` }}
                        transition={motionTokens.snappy}
                      />
                    </div>
                    <p className="mt-3 text-caption-1 leading-snug text-muted">{t(COPY.caveat)}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Widget>
  );
}
