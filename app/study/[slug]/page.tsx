import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/case/CaseStudyView";
import { getStudy, study } from "@/lib/study";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return study.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getStudy((await params).slug);
  if (!item) return {};
  return {
    title: item.title.en,
    description: item.summary.en,
    alternates: { canonical: `/study/${item.slug}` },
  };
}

export default async function StudyPage({ params }: Props) {
  const item = getStudy((await params).slug);
  if (!item) notFound();
  return <CaseStudyView study={item} />;
}
