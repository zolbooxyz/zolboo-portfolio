import type { Metadata } from "next";
import Film from "@/components/present/film/Film";

export const metadata: Metadata = {
  title: "Эхчүүдийн витамины судалгаа",
  description: "BAM700 бие даалтын хамгаалалтын танилцуулга",
  alternates: { canonical: "/study/bam700/present" },
  robots: { index: false, follow: false },
};

export default function PresentPage() {
  return <Film />;
}
