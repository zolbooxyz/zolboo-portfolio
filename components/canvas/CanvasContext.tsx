"use client";

import { createContext, useContext } from "react";
import type { NodeId } from "@/lib/canvas";

export type CanvasApi = {
  /** desktop infinite canvas is active (lg+); false = vertical flow */
  isCanvas: boolean;
  /** move the camera to a node (canvas) or scroll to it (flow) */
  goTo: (id: NodeId) => void;
  /** nodes on the visitor's suggested route (highlighted) */
  route: NodeId[];
  setRoute: (r: NodeId[]) => void;
  startTour: (r: NodeId[]) => void;
  /** node the tour is currently on */
  focus: NodeId | null;
};

export const CanvasCtx = createContext<CanvasApi | null>(null);

export function useCanvas() {
  const c = useContext(CanvasCtx);
  if (!c) throw new Error("useCanvas must be used inside <ProcessCanvas>");
  return c;
}
