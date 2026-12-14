"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { motionTokens } from "@/lib/motion";
import { useLang } from "@/lib/LanguageContext";
import type { Bi } from "@/lib/site";

const L = (mn: string, en: string): Bi => ({ mn, en });

// requirement → page traceability: each page in the sitemap answers one need
type Page = { name: Bi; badge?: string; need: Bi; chips?: Bi[] };

const ROOT: Page = { name: L("Нүүр", "Home"), need: L("Эхний хэдэн секундэд компани хэн, юу хийдгийг ойлгуулах.", "In the first seconds: who the firm is and what it does.") };

const PAGES: Page[] = [
  { name: L("Бидний тухай", "About"), need: L("Итгэл төрүүлэх: Улаанбаатар дахь төв оффис, АНЭУ дахь салбар.", "Build trust: HQ in Ulaanbaatar, office in the UAE.") },
  { name: L("Үйлчилгээ", "Services"), badge: "×5", need: L("Үйлчилгээ бүрийг тусдаа хуудсаар дэлгэрэнгүй тайлбарлах.", "Explain each service in depth on its own page.") },
  {
    name: L("Салбарууд", "Industries"), badge: "×7",
    need: L("Компанийн ажилладаг 7 салбарыг нэг хуудсанд харуулах.", "Show all 7 sectors the firm works in on one page."),
    chips: [L("Уул уурхай", "Mining"), L("Эрчим хүч", "Energy"), L("Газрын тос, хий", "Oil & gas"), L("Дэд бүтэц", "Infrastructure"), L("Үйлдвэрлэл", "Manufacturing"), L("Үл хөдлөх", "Real estate"), L("Олон улсын худалдаа", "International trade")],
  },
  { name: L("Түгээмэл асуулт", "FAQ"), need: L("Хөрөнгө оруулагчийн нийтлэг асуултад урьдчилж хариулах.", "Answer investors' common questions up front.") },
  { name: L("Холбоо барих", "Contact"), need: L("Сонирхсон хүнийг хүсэлт илгээхэд хүргэх.", "Turn interest into an enquiry.") },
];

export default function Sitemap() {
  const { t } = useLang();
  const [active, setActive] = useState(-1); // -1 = root
  const cur = active < 0 ? ROOT : PAGES[active];

  const node = (on: boolean) =>
    `rounded-xl border px-3 py-2 text-footnote font-semibold transition-all duration-300 ease-ios ${
      on ? "scale-105 border-tint bg-widget shadow-widget" : "border-line/10 bg-widget hover:border-line/30"
    }`;

  return (
    <div>
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[640px]">
          <div className="flex justify-center">
            <button onClick={() => setActive(-1)} aria-pressed={active < 0} className={node(active < 0)}>
              {t(ROOT.name)}
            </button>
          </div>
          {/* trunk + branches */}
          <div className="mx-auto h-5 w-0.5 bg-tint/70" />
          <div className="relative grid grid-cols-5 gap-3">
            <div className="absolute left-[10%] right-[10%] top-0 h-0.5 bg-tint/70" />
            {PAGES.map((p, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="h-5 w-0.5 bg-tint/70" />
                <button onClick={() => setActive(i)} aria-pressed={active === i} className={`${node(active === i)} relative`}>
                  {t(p.name)}
                  {p.badge && (
                    <span className="absolute -right-2 -top-2 rounded-full bg-tint px-1.5 font-mono text-caption-2 text-white">{p.badge}</span>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={motionTokens.fade}
          className="mt-5 rounded-xl bg-widget/80 p-4"
        >
          <div className="label">{t(L("Хариулах шаардлага", "Requirement it answers"))}</div>
          <p className="mt-1.5 text-subhead">{t(cur.need)}</p>
          {cur.chips && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {cur.chips.map((c) => (
                <span key={c.en} className="rounded-md bg-inset px-2 py-1 text-caption-1 text-ink-2">{t(c)}</span>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
