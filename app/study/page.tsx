import type { Metadata } from "next";
import StudyIndex from "@/components/study/StudyIndex";
import { STUDY_COPY } from "@/lib/study";

export const metadata: Metadata = {
  title: STUDY_COPY.title.en,
  description: STUDY_COPY.lead.en,
  alternates: { canonical: "/study" },
};

export default function StudyPage() {
  return <StudyIndex />;
}
