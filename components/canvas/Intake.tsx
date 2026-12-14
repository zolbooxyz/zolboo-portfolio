"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ClipboardList, Play, RotateCcw } from "lucide-react";
import Widget, { WidgetTitle } from "@/components/Widget";
import { useCanvas } from "@/components/canvas/CanvasContext";
import { INTAKE, NODE_LABEL, routeFor, type Answers } from "@/lib/canvas";
import { motionTokens } from "@/lib/motion";
import { useLang } from "@/lib/LanguageContext";

const KEY = "intake";

// Requirements elicitation as the welcome: 3 questions → a one-page spec
// (user story + suggested route) that highlights nodes and drives the tour.
export default function Intake({ index }: { index: number }) {
  const { t } = useLang();
  const { isCanvas, setRoute, startTour } = useCanvas();
  const [a, setA] = useState<Answers>({});
  const [skipped, setSkipped] = useState(false);

  // restore a previous visit
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "{}") as Answers;
      if (saved.who && saved.want && saved.time) setA(saved);
    } catch {}
  }, []);

  const qs = INTAKE.questions;
  const step = qs.findIndex((q) => !a[q.key]);
  const done = step === -1;
  const route = done ? routeFor(a as Required<Answers>) : [];

  useEffect(() => {
    setRoute(route);
    if (done) {
      try {
        localStorage.setItem(KEY, JSON.stringify(a));
      } catch {}
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, a.who, a.want, a.time]);

  const restart = () => {
    setA({});
    setSkipped(false);
    try {
      localStorage.removeItem(KEY);
    } catch {}
  };

  const q = done ? null : qs[step];

  return (
    <Widget index={index} label={t(INTAKE.title)} className="flex h-full flex-col p-6">
      <WidgetTitle
        icon={<ClipboardList size={17} strokeWidth={2.4} />}
        tint="text-pink"
        right={
          done || skipped ? null : (
            <button onClick={() => setSkipped(true)} className="text-footnote text-muted hover:text-ink">
              {t(INTAKE.skip)}
            </button>
          )
        }
      >
        {t(INTAKE.title)}
      </WidgetTitle>

      <AnimatePresence mode="wait" initial={false}>
        {skipped ? (
          <motion.div key="skip" {...fade} className="flex flex-1 flex-col justify-center gap-4">
            <p className="text-title-3 font-semibold leading-snug">{t(INTAKE.intro)}</p>
            <button onClick={restart} className="press w-fit rounded-full bg-fill/20 px-4 py-2 text-subhead font-medium text-tint">
              {t(INTAKE.questions[0].q)}
            </button>
          </motion.div>
        ) : q ? (
          <motion.div key={q.key} {...fade} className="flex flex-1 flex-col">
            {step === 0 && <p className="mt-4 text-subhead text-ink-2">{t(INTAKE.intro)}</p>}
            <div className="mt-6 flex gap-1.5" aria-hidden>
              {qs.map((_, i) => (
                <span key={i} className={`h-1 flex-1 rounded-full ${i <= step ? "bg-pink" : "bg-fill/25"}`} />
              ))}
            </div>
            <h3 className="mt-5 text-title-1 font-bold tracking-tight">{t(q.q)}</h3>
            <div className="mt-5 space-y-2" role="group" aria-label={t(q.q)}>
              {q.options.map((o) => (
                <button
                  key={o.v}
                  onClick={() => setA((prev) => ({ ...prev, [q.key]: o.v }))}
                  className="press-row flex w-full items-center gap-3 rounded-tile bg-inset px-4 py-3.5 text-left text-body font-medium transition-colors hover:bg-fill/25"
                >
                  <span className="h-[20px] w-[20px] shrink-0 rounded-full border-2 border-muted/60" />
                  {t(o.l)}
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div key="spec" {...fade} className="flex flex-1 flex-col">
            <div className="mt-4 flex items-center justify-between">
              <span className="font-mono text-caption-1 text-muted">SPEC-001</span>
              <span className="rounded-full bg-pink/15 px-2.5 py-0.5 text-footnote font-semibold text-pink">
                {t(INTAKE.who[a.who!])}
              </span>
            </div>
            <p className="mt-3 text-title-3 font-semibold leading-snug">“{t(INTAKE.need[a.who!])}”</p>

            <div className="label mt-5">{t(INTAKE.route)}</div>
            <ol className="mt-2 overflow-hidden rounded-tile bg-inset">
              {route.map((id, i) => (
                <li key={id} className={i ? "border-t border-line/30" : ""}>
                  <a href={`#n-${id}`} className="flex items-center gap-3 px-3.5 py-2 text-subhead transition-colors hover:bg-fill/20">
                    <span className="tabular grid h-5 w-5 shrink-0 place-items-center rounded-full bg-tint text-caption-2 font-bold text-white">
                      {i + 1}
                    </span>
                    {t(NODE_LABEL[id]!)}
                  </a>
                </li>
              ))}
            </ol>

            <div className="mt-auto flex items-center gap-4 pt-5">
              {isCanvas && (
                <button
                  onClick={() => startTour(route)}
                  className="press inline-flex items-center gap-2 rounded-full bg-tint px-5 py-2.5 text-body font-medium text-white hover:brightness-110"
                >
                  <Play size={16} fill="currentColor" aria-hidden /> {t(INTAKE.tour)}
                </button>
              )}
              <button onClick={restart} className="inline-flex items-center gap-1.5 text-subhead font-medium text-tint">
                <RotateCcw size={15} aria-hidden /> {t(INTAKE.restart)}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Widget>
  );
}

const fade = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: motionTokens.fade,
};
