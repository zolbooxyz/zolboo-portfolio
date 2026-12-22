"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { motionTokens } from "@/lib/motion";
import { useLang } from "@/lib/LanguageContext";
import type { Bi } from "@/lib/site";

const L = (mn: string, en: string): Bi => ({ mn, en });

// survey analysis pipeline — done steps solid, pending steps dashed
const STEPS: { name: Bi; metric?: string; what: Bi; why: Bi; done: boolean }[] = [
  { name: L("Цуглуулалт", "Collect"), metric: "n=100", what: L("Google Forms-оор 100 хариулт цуглуулсан.", "100 responses via Google Forms."), why: L("Бүх шинжилгээний түүхий материал.", "The raw material for everything after."), done: true },
  { name: L("Цэвэрлэгээ", "Clean"), what: L("SPSS руу оруулж, хувьсагч бүрийг кодолж, шошголсон.", "Imported to SPSS, coded and labelled every variable."), why: L("Буруу кодлосон өгөгдөл буруу дүгнэлт өгнө.", "Badly coded data gives wrong conclusions."), done: true },
  { name: L("Тодорхойлох", "Describe"), what: L("Давтамж, олон хариулттай асуултын хүснэгтүүд.", "Frequencies and multiple-response tables."), why: L("Хэн хариулсан, юу хэрэглэдгийн ерөнхий зураг.", "The big picture: who answered, what they use."), done: true },
  { name: L("Фактор", "Factor"), metric: "KMO .917", what: L("Олон асуултыг 2 үндсэн хүчин зүйлд бүлэглэсэн.", "Grouped many items into 2 underlying factors."), why: L("Олон асуултыг цөөн, ойлгомжтой хэмжүүр болгох.", "Turn many questions into a few clear measures."), done: true },
  { name: L("Найдвартай байдал", "Reliability"), metric: "α .779–.949", what: L("4 бүлэг асуултын Cronbach α-г шалгасан.", "Checked Cronbach's α for four question groups."), why: L("Хэмжүүр тогтвортой эсэхийг батлах.", "Prove each measure is consistent."), done: true },
  { name: L("Хамаарал", "Correlation"), metric: "ρ", what: L("Spearman корреляцаар хувьсагчдын холбоог шалгасан.", "Spearman correlation between variables."), why: L("Эрэмбэт өгөгдөлд тохирох арга.", "The right test for ordinal data."), done: true },
  { name: L("Регресс", "Regression"), metric: "R² .361", what: L("Загвар хэлбэлзлийн 36.1%-ийг тайлбарласан.", "The model explains 36.1% of the variance."), why: L("Юу нь хамгийн их нөлөөлдгийг тоогоор харуулах.", "Show in numbers what matters most."), done: true },
  { name: L("χ² тест", "χ² test"), what: L("Бүлэг × тогтмол хэрэглээ.", "Group × regular use."), why: L("Бүлгүүдийн ялгааг шалгах.", "Test differences between groups."), done: false },
  { name: L("Нээлттэй асуулт", "Open answers"), what: L("Чөлөөт хариултуудыг ангилж кодлох.", "Categorise and code free-text answers."), why: L("Тоонд баригдаагүй санааг олох.", "Catch what the numbers miss."), done: false },
];

export default function Pipeline() {
  const { t } = useLang();
  const [active, setActive] = useState(STEPS.findIndex((s) => s.metric === "R² .361"));
  const s = STEPS[active];

  return (
    <div>
      <div className="overflow-x-auto pb-2">
        <ol className="flex min-w-max items-center">
          {STEPS.map((st, i) => {
            const on = i === active;
            return (
              <li key={i} className="flex items-center">
                <button
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={`relative rounded-xl border px-3 py-2 text-left transition-all duration-300 ease-ios ${
                    on ? "scale-105 border-tint bg-widget shadow-widget" : st.done ? "border-line/10 bg-widget/80 hover:border-line/30" : "border-dashed border-line/25 bg-transparent hover:border-line/40"
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-mono text-caption-2 text-muted">
                    {st.done ? <Check size={11} className="text-green" /> : <span className="h-1.5 w-1.5 rounded-full bg-muted" />}
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className={`whitespace-nowrap text-footnote font-semibold ${st.done ? "" : "text-ink-2"}`}>{t(st.name)}</div>
                  {st.metric && <div className="font-mono text-caption-2 text-tint">{st.metric}</div>}
                </button>
                {i < STEPS.length - 1 && (
                  <span className={`mx-1 h-0.5 w-5 ${STEPS[i + 1].done ? "bg-tint/70" : "border-t-2 border-dashed border-line/25"}`} />
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={motionTokens.fade}
          className="mt-4 grid gap-3 sm:grid-cols-2"
        >
          <div className="rounded-xl bg-widget/80 p-4">
            <div className="label">{t(L("Юу", "What"))}</div>
            <p className="mt-1.5 text-subhead">{t(s.what)}</p>
          </div>
          <div className="rounded-xl bg-widget/80 p-4">
            <div className="label">{t(L("Яагаад", "Why"))}</div>
            <p className="mt-1.5 text-subhead">{t(s.why)}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
