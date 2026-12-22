"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize } from "lucide-react";
import { IOS_EASE } from "@/lib/motion";
import Deck from "../Deck";
import { BEATS, SECTIONS } from "./beats";
import { Engine } from "./engine";
import { Head } from "./type";

// One continuous shot: a WebGL particle cloud underneath, kinetic type on a
// scaled 1280×720 stage on top, and labels pinned to points in the 3D scene.
const LAST = BEATS.length - 1;
const clamp = (i: number) => Math.max(0, Math.min(LAST, i));
const SHIFT = { left: "0", center: "-50%", right: "-100%" };

export default function Film() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<Engine | null>(null);
  const pins = useRef<(HTMLDivElement | null)[]>([]);
  const scale = useRef(1);
  const beatRef = useRef(0);
  const [cur, setCur] = useState<number | null>(null); // null until the hash is read
  const [s, setS] = useState(1);
  const [plain, setPlain] = useState(false); // phone or no WebGL → slides
  const [hud, setHud] = useState(true);
  const [spss, setSpss] = useState(false); // the original SPSS figure over the scene

  const step = useCallback((d: number) => setCur((c) => clamp((c ?? 0) + d)), []);
  const fullscreen = useCallback(() => {
    const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
    p?.catch(() => {});
  }, []);

  useEffect(() => {
    if (window.innerWidth < 768) return setPlain(true);
    // the film is always dark, whatever theme the visitor saved
    const root = document.documentElement;
    const wasLight = root.classList.contains("light");
    root.classList.remove("light");

    let e: Engine;
    try {
      e = new Engine(canvas.current!, window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch {
      setPlain(true);
      return;
    }
    engine.current = e;
    e.onFrame = () => {
      const labels = BEATS[beatRef.current].labels;
      labels?.forEach((l, i) => {
        const el = pins.current[i];
        if (!el) return;
        const [x, y] = e.project(l.at);
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.current})`;
      });
    };
    const fit = () => {
      scale.current = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
      setS(scale.current);
      e.resize();
    };
    const fromHash = () => setCur(clamp((Number(window.location.hash.slice(1)) || 1) - 1));
    let idle = 0;
    const onMove = (ev: PointerEvent) => {
      e.point(ev.clientX, ev.clientY);
      setHud(true);
      window.clearTimeout(idle);
      idle = window.setTimeout(() => setHud(false), 2200);
    };
    idle = window.setTimeout(() => setHud(false), 5000);
    fit();
    fromHash();
    window.addEventListener("resize", fit);
    window.addEventListener("hashchange", fromHash);
    window.addEventListener("pointermove", onMove);
    return () => {
      window.clearTimeout(idle);
      window.removeEventListener("resize", fit);
      window.removeEventListener("hashchange", fromHash);
      window.removeEventListener("pointermove", onMove);
      engine.current = null;
      e.dispose();
      if (wasLight) root.classList.add("light");
    };
  }, []);

  useEffect(() => {
    if (cur === null) return;
    beatRef.current = cur;
    setSpss(false);
    engine.current?.show(BEATS[cur].shot);
    // keep the beat in the URL so a reload mid-defence returns to it
    if (cur > 0 || window.location.hash) window.history.replaceState(window.history.state, "", `#${cur + 1}`);
  }, [cur]);

  useEffect(() => {
    if (plain) return; // Deck brings its own keys
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === " " && (e.target as HTMLElement).closest?.("button")) return;
      if (["ArrowRight", "PageDown", " "].includes(e.key)) step(1);
      else if (["ArrowLeft", "PageUp"].includes(e.key)) step(-1);
      else if (e.key === "Home") setCur(0);
      else if (e.key === "End") setCur(LAST);
      // e.code: F also works while the Cyrillic keyboard layout is active
      else if (e.code === "KeyF") fullscreen();
      else if (e.code === "KeyS") setSpss((v) => !v);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [plain, step, fullscreen]);

  if (plain) return <Deck />;

  const beat = cur === null ? null : BEATS[cur];
  const round = "pointer-events-auto grid h-10 w-10 place-items-center rounded-full bg-fill/30 text-ink press disabled:opacity-30";

  return (
    <main className={`fixed inset-0 overflow-hidden bg-bg ${hud ? "" : "cursor-none"}`}>
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />

      <AnimatePresence>
        {beat && (
          <motion.div key={cur} className="pointer-events-none absolute inset-0" exit={{ opacity: 0, filter: "blur(10px)" }} transition={{ duration: 0.35 }}>
            <div className="absolute left-1/2 top-1/2 h-[720px] w-[1280px]" style={{ transform: `translate(-50%, -50%) scale(${s})` }}>
              {beat.title && <Head kicker={SECTIONS[beat.section]} title={beat.title} sub={beat.sub} />}
              {beat.ui}
              {(beat.caption || beat.source) && (
                <motion.div className="absolute bottom-[22px] left-[72px] right-[72px] leading-snug" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.8 }}>
                  {beat.caption && <p className="text-callout font-semibold">{beat.caption}</p>}
                  {beat.source && <p className="text-subhead text-muted">{beat.source}</p>}
                </motion.div>
              )}
            </div>
            {beat.labels?.map((l, i) => {
              const align = l.align ?? "center";
              return (
                <div
                  key={i}
                  // the outgoing beat unmounts later than the new one mounts, so only clear our own slot
                  ref={(el) => {
                    if (el) pins.current[i] = el;
                  }}
                  className="absolute left-0 top-0 h-0 w-0"
                  style={{ transform: "translate(-999px, 0)" }}
                >
                  <div className="absolute" style={{ width: l.w ?? "max-content", textAlign: align, transform: `translate(${SHIFT[align]}, ${align === "center" ? "0" : "-50%"})` }}>
                    <motion.div
                      initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ duration: 0.8, ease: IOS_EASE, delay: 1 + Math.min(i, 14) * 0.06 }}
                    >
                      {l.node}
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {spss && beat?.original && (
          <motion.figure key="spss" className="absolute inset-0 grid place-content-center gap-4 bg-black/70 backdrop-blur-md" onClick={() => setSpss(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <motion.div className="rounded-widget bg-white p-6" initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.96 }} transition={{ duration: 0.45, ease: IOS_EASE }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={beat.original} alt={beat.caption ?? ""} className="max-h-[74vh] max-w-[80vw]" />
            </motion.div>
            <figcaption className="text-center text-body text-ink-2">SPSS-ийн анхны график</figcaption>
          </motion.figure>
        )}
      </AnimatePresence>

      {/* controls appear with the mouse and leave with it */}
      <div className={`pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-end gap-3 p-4 transition-opacity duration-500 focus-within:opacity-100 ${hud ? "opacity-100" : "opacity-0"}`}>
        <span className="tabular mr-1 text-subhead text-ink-2">{beat && `${cur! + 1} / ${BEATS.length}`}</span>
        {beat?.original && <button className="pointer-events-auto h-10 rounded-full bg-fill/30 px-4 text-subhead font-semibold text-ink press" onClick={() => setSpss((v) => !v)}>SPSS график (S)</button>}
        <button className={round} onClick={() => step(-1)} disabled={cur === 0} aria-label="Өмнөх"><ChevronLeft size={22} /></button>
        <button className={round} onClick={() => step(1)} disabled={cur === LAST} aria-label="Дараагийн"><ChevronRight size={22} /></button>
        <button className={round} onClick={fullscreen} aria-label="Бүтэн дэлгэц (F)"><Maximize size={18} /></button>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-fill/10">
        <div className="h-full bg-tint transition-[width] duration-700 ease-ios" style={{ width: `${(((cur ?? 0) + 1) / BEATS.length) * 100}%` }} />
      </div>
    </main>
  );
}
