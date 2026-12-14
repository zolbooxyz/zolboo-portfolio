import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyView from "@/components/case/CaseStudyView";
import { getWork, work } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getWork((await params).slug);
  if (!study) return {};
  return {
    title: study.title.en,
    description: study.summary.en,
    alternates: { canonical: `/work/${study.slug}` },
  };
}

export default async function WorkPage({ params }: Props) {
  const study = getWork((await params).slug);
  if (!study) notFound();
  return <CaseStudyView study={study} />;
}
