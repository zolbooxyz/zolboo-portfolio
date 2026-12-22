import type { Metadata } from "next";
import Deck from "@/components/present/Deck";

// Plain-slide backup of the film, for machines without WebGL.
export const metadata: Metadata = {
  title: "Эхчүүдийн витамины судалгаа (слайд)",
  robots: { index: false, follow: false },
};

export default function SlidesPage() {
  return <Deck />;
}
