"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValueEvent, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, Minus, Plus, X } from "lucide-react";
import Nav from "@/components/Nav";
import Logo from "@/components/Logo";
import Intro from "@/components/widgets/Intro";
import Portrait from "@/components/widgets/Portrait";
import Now from "@/components/widgets/Now";
import Insight from "@/components/widgets/Insight";
import Journey from "@/components/widgets/Journey";
import Contact from "@/components/widgets/Contact";
import Stack from "@/components/widgets/Stack";
import Intake from "@/components/canvas/Intake";
import { CanvasCtx } from "@/components/canvas/CanvasContext";
import { Events, LaneBands, LaneHeading, Node, ProjectNode, StepNode } from "@/components/canvas/Nodes";
import { useCamera } from "@/components/canvas/useCamera";
import { motionTokens } from "@/lib/motion";
import { useLang } from "@/lib/LanguageContext";
import { ANCHORS, ASSOCIATIONS, FLOWS, NODES, NODE_LABEL, TOKEN_PATH, WORLD, type NodeId } from "@/lib/canvas";

const HINT = {
  mn: "Чирж хөдөлгөнө · ⌘/Ctrl + scroll томруулна",
  en: "Drag to pan · ⌘/Ctrl + scroll to zoom",
};
const TOUR = { mn: "Аялал", en: "Tour" };

export default function ProcessCanvas() {
  const { t } = useLang();
  const viewport = useRef<HTMLElement>(null);
  const [isCanvas, setIsCanvas] = useState(false);
  const cam = useCamera(viewport, isCanvas);
  const [route, setRoute] = useState<NodeId[]>([]);
  const [tour, setTour] = useState<{ route: NodeId[]; i: number } | null>(null);
  const focus = tour ? tour.route[tour.i] : null;
  const [zoom, setZoom] = useState(100);
  useMotionValueEvent(cam.k, "change", (v) => setZoom(Math.round(v * 100)));

  // canvas from lg up (and only with a fine pointer); vertical flow below
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const sync = () => setIsCanvas(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // opening shot (or the anchor in the URL)
  useEffect(() => {
    if (!isCanvas) return;
    const fromHash = () => cam.flyTo(ANCHORS[window.location.hash.slice(1)] ?? ANCHORS.top, 40);
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCanvas]);

  const goTo = useCallback(
    (id: NodeId) => {
      if (isCanvas) cam.flyTo(NODES[id], 160, 0.85);
      else document.getElementById(`n-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [cam, isCanvas],
  );

  useEffect(() => {
    if (focus) goTo(focus);
  }, [focus, goTo]);

  const startTour = useCallback((r: NodeId[]) => setTour({ route: r, i: 0 }), []);
  const step = (d: number) =>
    setTour((s) => (s ? { ...s, i: Math.min(s.route.length - 1, Math.max(0, s.i + d)) } : s));

  // in-page anchors (#top, #work, #n-clinic…) move the camera instead of scrolling
  useEffect(() => {
    if (!isCanvas) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const node = id.startsWith("n-") ? (id.slice(2) as NodeId) : null;
      if (ANCHORS[id]) cam.flyTo(ANCHORS[id], 60);
      else if (node && node in NODES) cam.flyTo(NODES[node], 160, 0.85);
      else return;
      e.preventDefault();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [cam, isCanvas]);

  // keyboard: arrows pan, +/- zoom, 0 fit, ←/→ step the tour, Esc ends it
  useEffect(() => {
    if (!isCanvas) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea")) return;
      const map: Record<string, () => void> = {
        "+": () => cam.zoomAt(1.25, undefined, undefined, true),
        "=": () => cam.zoomAt(1.25, undefined, undefined, true),
        "-": () => cam.zoomAt(0.8, undefined, undefined, true),
        "0": () => cam.flyTo(ANCHORS.top, 40),
        ArrowUp: () => cam.panBy(0, 120),
        ArrowDown: () => cam.panBy(0, -120),
        ArrowLeft: () => (tour ? step(-1) : cam.panBy(120, 0)),
        ArrowRight: () => (tour ? step(1) : cam.panBy(-120, 0)),
        Escape: () => setTour(null),
      };
      const fn = map[e.key];
      if (fn) {
        e.preventDefault();
        fn();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cam, isCanvas, tour]);

  // dotted grid that moves with the camera
  const grid = useTransform(cam.k, (k) => `${18 * k}px ${18 * k}px`);
  const gridPos = useMotionTemplate`${cam.x}px ${cam.y}px`;

  return (
    <CanvasCtx.Provider value={{ isCanvas, goTo, route, setRoute, startTour, focus }}>
      <Nav />
      <motion.main
        ref={viewport}
        aria-label="Process model"
        style={isCanvas ? { backgroundSize: grid, backgroundPosition: gridPos } : undefined}
        className="relative px-4 pb-10 md:px-6 lg:fixed lg:inset-0 lg:z-0 lg:cursor-grab lg:overflow-clip lg:p-0 lg:data-[dragging]:cursor-grabbing lg:[background-image:radial-gradient(circle,rgb(var(--line)/0.35)_1px,transparent_1.3px)]"
      >
        <motion.div
          className="world mx-auto max-w-[1400px] lg:absolute lg:left-0 lg:top-0 lg:mx-0 lg:h-[2600px] lg:w-[2520px] lg:max-w-none"
          style={{ x: cam.x, y: cam.y, scale: cam.k, transformOrigin: "0 0" }}
        >
          <LaneBands />

          {/* sequence flows + associations, under the nodes */}
          <svg aria-hidden width={WORLD.w} height={WORLD.h} className="pointer-events-none absolute inset-0 hidden text-ink-2 lg:block">
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
              </marker>
            </defs>
            {FLOWS.map((d) => (
              <path key={d} d={d} fill="none" stroke="currentColor" strokeOpacity={0.55} strokeWidth={2} markerEnd="url(#arrow)" />
            ))}
            {ASSOCIATIONS.map((d) => (
              <path key={d} d={d} fill="none" stroke="currentColor" strokeOpacity={0.4} strokeWidth={1.5} strokeDasharray="3 6" />
            ))}
          </svg>
          {/* the token walking the main path */}
          <span
            aria-hidden
            className="token absolute left-0 top-0 hidden h-4 w-4 rounded-full bg-tint ring-[6px] ring-tint/25 lg:block"
            style={{ offsetPath: `path("${TOKEN_PATH}")` }}
          />
          <Events />

          {/* 01 · Me */}
          <section className="grid gap-4 md:grid-cols-2 lg:block">
            <LaneHeading index={0} />
            <Node id="intro" className="md:col-span-2">
              <Intro index={0} className="h-full" />
            </Node>
            <Node id="intake">
              <Intake index={1} />
            </Node>
            <Node id="portrait">
              <Portrait index={2} className="h-full" />
            </Node>
            <Node id="now">
              <Now index={3} className="h-full" />
            </Node>
          </section>

          {/* 02 · Method */}
          <section className="grid gap-4 md:grid-cols-2 lg:block">
            <LaneHeading index={1} />
            {(["req", "ana", "mod", "sys"] as const).map((id, i) => (
              <Node key={id} id={id}>
                <StepNode i={i} index={i} />
              </Node>
            ))}
            <Node id="stack" className="md:col-span-2">
              <Stack index={4} className="h-full" />
            </Node>
          </section>

          {/* 03 · Work */}
          <section id="work" className="grid scroll-mt-24 gap-4 md:grid-cols-2 lg:block">
            <LaneHeading index={2} />
            {(["survey", "clinic", "uae"] as const).map((id, i) => (
              <Node key={id} id={id} className={id === "uae" ? "md:col-span-2" : ""}>
                <ProjectNode slug={id} index={i} />
              </Node>
            ))}
            <Node id="insight">
              <Insight index={3} className="h-full" />
            </Node>
            <Node id="journey">
              <Journey index={4} className="h-full" />
            </Node>
          </section>

          {/* 04 · Contact */}
          <section className="grid gap-4 md:grid-cols-2 lg:block">
            <LaneHeading index={3} />
            <Node id="contact">
              <Contact index={0} className="h-full" />
            </Node>
          </section>
        </motion.div>

        {/* HUD (canvas only) */}
        {isCanvas && (
          <>
            <div data-hud className="material fixed bottom-5 right-5 z-40 flex items-center gap-0.5 rounded-full p-1 text-ink">
              <HudBtn label="Zoom out" onClick={() => cam.zoomAt(0.8, undefined, undefined, true)}>
                <Minus size={16} />
              </HudBtn>
              <span className="tabular w-12 text-center text-footnote font-medium text-ink-2">{zoom}%</span>
              <HudBtn label="Zoom in" onClick={() => cam.zoomAt(1.25, undefined, undefined, true)}>
                <Plus size={16} />
              </HudBtn>
              <HudBtn label="Fit" onClick={() => cam.flyTo({ x: 0, y: 0, ...WORLD }, 40)}>
                <Maximize2 size={15} />
              </HudBtn>
            </div>
            <div data-hud className="fixed bottom-7 left-6 z-40 text-footnote text-muted">{t(HINT)}</div>

            <AnimatePresence>
              {tour && (
                <motion.div
                  data-hud
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={motionTokens.snappy}
                  className="material fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full py-1 pl-4 pr-1 text-ink shadow-overlay"
                >
                  <span className="text-footnote font-semibold text-tint">{t(TOUR)}</span>
                  <span className="tabular ml-1.5 text-footnote text-muted">
                    {tour.i + 1}/{tour.route.length}
                  </span>
                  <span className="ml-2 mr-2 min-w-[8rem] text-subhead font-semibold">{t(NODE_LABEL[focus!]!)}</span>
                  <HudBtn label="Previous" onClick={() => step(-1)} disabled={tour.i === 0}>
                    <ChevronLeft size={18} />
                  </HudBtn>
                  <HudBtn label="Next" onClick={() => step(1)} disabled={tour.i === tour.route.length - 1}>
                    <ChevronRight size={18} />
                  </HudBtn>
                  <HudBtn label="End tour" onClick={() => setTour(null)}>
                    <X size={16} />
                  </HudBtn>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </motion.main>

      <footer className="flex items-center justify-center gap-2 pb-10 text-footnote text-muted lg:hidden">
        <Logo className="text-ink" /> · © {new Date().getFullYear()}
      </footer>
    </CanvasCtx.Provider>
  );
}

function HudBtn({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      aria-label={label}
      onClick={onClick}
      aria-disabled={disabled || undefined}
      className="press grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-fill/20"
    >
      {children}
    </button>
  );
}
