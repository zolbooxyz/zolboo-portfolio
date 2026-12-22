"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize } from "lucide-react";
import { motionTokens } from "@/lib/motion";
import { SECTIONS, SLIDES } from "./Slides";

// Defence deck. Slides are laid out on a fixed 1280×656 stage and scaled to the
// window, so every projector shows the same composition. Phones scroll instead.
const W = 1280;
const H = 656;
const BAR = 64;
const LAST = SLIDES.length - 1;
const clamp = (i: number) => Math.max(0, Math.min(LAST, i));

export default function Deck() {
  const [cur, setCur] = useState(0);
  const [scale, setScale] = useState<number | null>(null); // null = phone layout
  const ready = useRef(false);
  const scroller = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const step = useCallback((d: number) => setCur((c) => clamp(c + d)), []);
  const fullscreen = useCallback(() => {
    const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
    p?.catch(() => {});
  }, []);

  useEffect(() => {
    const fit = () =>
      setScale(window.innerWidth < 768 ? null : Math.min(window.innerWidth / W, (window.innerHeight - BAR) / H));
    const fromHash = () => {
      const n = Number(window.location.hash.slice(1));
      if (n) setCur(clamp(n - 1));
    };
    fit();
    fromHash();
    window.addEventListener("resize", fit);
    window.addEventListener("hashchange", fromHash);
    return () => {
      window.removeEventListener("resize", fit);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);

  // keep the slide in the URL so a reload mid-defence returns to it
  useEffect(() => {
    if (!ready.current) {
      ready.current = true;
      return;
    }
    window.history.replaceState(window.history.state, "", `#${cur + 1}`);
    scroller.current?.scrollTo(0, 0);
  }, [cur]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      // Space on a focused button should press that button only
      if (e.key === " " && (e.target as HTMLElement).closest?.("button")) return;
      if (["ArrowRight", "PageDown", " "].includes(e.key)) step(1);
      else if (["ArrowLeft", "PageUp"].includes(e.key)) step(-1);
      else if (e.key === "Home") setCur(0);
      else if (e.key === "End") setCur(LAST);
      // e.code: F also works while the Cyrillic keyboard layout is active
      else if (e.code === "KeyF") fullscreen();
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, fullscreen]);

  const slide = SLIDES[cur];
  const round = "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-fill/20 text-ink press disabled:opacity-40";

  return (
    <main className="fixed inset-0 flex flex-col bg-bg">
      <div
        ref={scroller}
        className="relative min-h-0 flex-1 overflow-y-auto overflow-x-hidden md:overflow-hidden"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
        }}
      >
        <div
          data-stage
          className="px-4 py-6 md:absolute md:left-1/2 md:top-1/2 md:flex md:h-[656px] md:w-[1280px] md:flex-col md:px-14 md:pb-5 md:pt-9"
          style={scale ? { transform: `translate(-50%, -50%) scale(${scale})` } : undefined}
        >
          <motion.div
            key={cur}
            className="flex flex-col md:min-h-0 md:flex-1"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={motionTokens.gentle}
            aria-live="polite"
          >
            {slide.title && <h1 className="mb-6 text-title-1 font-bold leading-tight tracking-tight md:text-4xl">{slide.title}</h1>}
            <div data-body className={`md:min-h-0 md:flex-1 ${slide.title ? "" : "md:flex md:flex-col md:justify-center"}`}>{slide.body}</div>
            {slide.source && <p className="mt-4 text-footnote text-muted">Эх сурвалж: {slide.source}</p>}
            {slide.note && <p className="mt-4 text-body text-ink-2">{slide.note}</p>}
          </motion.div>
        </div>
      </div>

      <div className="h-0.5 bg-fill/20">
        <div className="h-full bg-tint transition-[width] duration-300 ease-ios" style={{ width: `${((cur + 1) / SLIDES.length) * 100}%` }} />
      </div>
      <footer className="flex h-[62px] shrink-0 items-center justify-between gap-3 px-4">
        <nav className="hidden items-center rounded-full bg-fill/20 p-0.5 md:flex" aria-label="Хэсгүүд">
          {SECTIONS.map((s, k) => {
            const on = slide.section === k;
            return (
              <button
                key={s}
                onClick={() => setCur(SLIDES.findIndex((x) => x.section === k))}
                aria-current={on ? "step" : undefined}
                className={`relative rounded-full px-4 py-1.5 text-footnote font-semibold ${on ? "text-ink" : "text-ink-2 hover:text-ink"}`}
              >
                {on && <motion.span layoutId="deck-thumb" className="absolute inset-0.5 rounded-full bg-thumb shadow-thumb" transition={motionTokens.snappy} />}
                <span className="relative">{s}</span>
              </button>
            );
          })}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <span className="tabular text-subhead text-ink-2">{cur + 1} / {SLIDES.length}</span>
          <button className={round} onClick={() => step(-1)} disabled={cur === 0} aria-label="Өмнөх хуудас"><ChevronLeft size={22} /></button>
          <button className={round} onClick={() => step(1)} disabled={cur === LAST} aria-label="Дараагийн хуудас"><ChevronRight size={22} /></button>
          <button className={round} onClick={fullscreen} aria-label="Бүтэн дэлгэц (F)"><Maximize size={18} /></button>
        </div>
      </footer>
    </main>
  );
}
