"use client";

import { useState } from "react";
import { useLang } from "@/lib/LanguageContext";
import type { Bi } from "@/lib/site";

const L = (mn: string, en: string): Bi => ({ mn, en });

// Same bands as the seminar: 1–4 low, 5–9 medium, 10–25 high.
const BANDS = [
  { max: 4, cell: "bg-green/25", dot: "bg-green", name: L("Бага", "Low"), act: L("Бүртгэлд үлдээж, үе үе ажиглана.", "Keep it in the register and check on it from time to time.") },
  { max: 9, cell: "bg-orange/30", dot: "bg-orange", name: L("Дунд", "Medium"), act: L("Эзэн томилж, хариу арга хэмжээг нь төлөвлөнө.", "Assign an owner and plan a response.") },
  { max: 25, cell: "bg-red/35", dot: "bg-red", name: L("Өндөр", "High"), act: L("Ажил эхлэхээс өмнө арга хэмжээ авч, удирдлагад мэдэгдэнэ.", "Act before work starts and tell management.") },
];
const band = (score: number) => BANDS.find((b) => score <= b.max)!;
const PROB = L("Магадлал", "Probability");
const IMPACT = L("Хохирол", "Impact");
const N = [1, 2, 3, 4, 5];

export default function RiskMatrix() {
  const { t } = useLang();
  const [sel, setSel] = useState({ p: 3, i: 2 });
  const score = sel.p * sel.i;
  const b = band(score);

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,420px)_1fr] md:items-center">
      <div>
        <div className="mb-2 text-footnote font-medium text-muted">{t(PROB)} ↑</div>
        <div className="grid grid-cols-5 gap-1.5">
          {[...N].reverse().flatMap((p) =>
            N.map((i) => {
              const on = sel.p === p && sel.i === i;
              return (
                <button
                  key={`${p}-${i}`}
                  onClick={() => setSel({ p, i })}
                  aria-pressed={on}
                  aria-label={`${t(PROB)} ${p}, ${t(IMPACT)} ${i}: ${p * i}`}
                  className={`press tabular grid h-12 place-items-center rounded-xl text-subhead font-semibold ${band(p * i).cell} ${on ? "ring-2 ring-ink" : ""}`}
                >
                  {p * i}
                </button>
              );
            }),
          )}
        </div>
        <div className="mt-2 text-right text-footnote font-medium text-muted">{t(IMPACT)} →</div>
      </div>

      <div aria-live="polite" className="rounded-xl bg-widget/80 p-5">
        <div className="text-subhead text-ink-2">
          {t(PROB)} {sel.p} × {t(IMPACT).toLowerCase()} {sel.i}
        </div>
        <div className="mt-2 flex items-center gap-3">
          <span className="tabular text-large-title font-bold leading-none">{score}</span>
          <span className={`h-3 w-3 rounded-full ${b.dot}`} />
          <span className="text-title-3 font-semibold">{t(b.name)}</span>
        </div>
        <p className="mt-3 text-body text-ink-2">{t(b.act)}</p>
      </div>
    </div>
  );
}
