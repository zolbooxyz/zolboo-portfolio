"use client";

import { useCallback, useEffect, useRef, type RefObject } from "react";
import { animate, useMotionValue } from "framer-motion";
import { IOS_EASE } from "@/lib/motion";
import type { Rect } from "@/lib/canvas";

const MIN = 0.2;
const MAX = 1.4;
const clamp = (k: number) => Math.min(MAX, Math.max(MIN, k));

// Pan/zoom camera for the infinite canvas. screen = world * k + (x, y).
// Trackpad: two-finger scroll pans, pinch (ctrl+wheel) zooms at the cursor.
// Mouse: drag the background to pan, ctrl/⌘+wheel to zoom.
export function useCamera(viewport: RefObject<HTMLElement | null>, enabled: boolean) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const k = useMotionValue(1);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const stop = () => [x, y, k].forEach((m) => m.stop());

  const to = useCallback(
    (nx: number, ny: number, nk: number, duration = 0.9) => {
      stop();
      const opts = { duration: reduce.current ? 0 : duration, ease: IOS_EASE };
      animate(x, nx, opts);
      animate(y, ny, opts);
      animate(k, nk, opts);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const flyTo = useCallback(
    (r: Rect, pad = 60, maxK = 1) => {
      const el = viewport.current;
      if (!el) return;
      const top = 76; // keep clear of the floating nav
      const vw = el.clientWidth;
      const vh = el.clientHeight - top;
      const nk = clamp(Math.min(maxK, vw / (r.w + pad * 2), vh / (r.h + pad * 2)));
      to(vw / 2 - (r.x + r.w / 2) * nk, top + vh / 2 - (r.y + r.h / 2) * nk, nk);
    },
    [to, viewport],
  );

  const zoomAt = useCallback(
    (factor: number, px?: number, py?: number, animated = false) => {
      const el = viewport.current;
      if (!el) return;
      const cx = px ?? el.clientWidth / 2;
      const cy = py ?? el.clientHeight / 2;
      const k0 = k.get();
      const k1 = clamp(k0 * factor);
      const nx = cx - (cx - x.get()) * (k1 / k0);
      const ny = cy - (cy - y.get()) * (k1 / k0);
      if (animated) to(nx, ny, k1, 0.35);
      else {
        stop();
        x.set(nx);
        y.set(ny);
        k.set(k1);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [to, viewport],
  );

  const panBy = useCallback(
    (dx: number, dy: number) => {
      stop();
      x.set(x.get() + dx);
      y.set(y.get() + dy);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  // wheel / pinch — needs a non-passive listener to stop page zoom
  useEffect(() => {
    const el = viewport.current;
    if (!el || !enabled) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        const rect = el.getBoundingClientRect();
        zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX - rect.left, e.clientY - rect.top);
      } else {
        panBy(-e.deltaX, -e.deltaY);
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [enabled, panBy, viewport, zoomAt]);

  // drag empty canvas to pan
  useEffect(() => {
    const el = viewport.current;
    if (!el || !enabled) return;
    let last: { x: number; y: number } | null = null;
    const down = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (e.button !== 0 || target.closest("[data-node], a, button, input, [data-hud]")) return;
      last = { x: e.clientX, y: e.clientY };
      el.setPointerCapture(e.pointerId);
      el.dataset.dragging = "true";
    };
    const move = (e: PointerEvent) => {
      if (!last) return;
      panBy(e.clientX - last.x, e.clientY - last.y);
      last = { x: e.clientX, y: e.clientY };
    };
    const up = () => {
      last = null;
      delete el.dataset.dragging;
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [enabled, panBy, viewport]);

  // reset to identity when falling back to the vertical flow
  useEffect(() => {
    if (!enabled) {
      stop();
      x.set(0);
      y.set(0);
      k.set(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled]);

  return { x, y, k, flyTo, zoomAt, panBy };
}
