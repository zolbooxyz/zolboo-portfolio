"use client";

import Link from "next/link";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import Widget, { WidgetTitle } from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// selected work list; each row opens its /work/[slug] case study
export default function Projects({ index, className = "" }: { index: number; className?: string }) {
  const { t } = useLang();
  return (
    <Widget id="work" index={index} label={t(site.projects.title)} className={`flex flex-col p-6 ${className}`}>
      <WidgetTitle
        icon={<FolderOpen size={16} className="text-signal" />}
        right={<span className="label">{site.projects.items.length}</span>}
      >
        {t(site.projects.title)}
      </WidgetTitle>

      <ul className="mt-4 flex-1 divide-y divide-line/[0.07]">
        {site.projects.items.map((p, i) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}`} className="group -mx-2 flex items-start gap-4 rounded-xl px-2 py-3.5 transition-colors hover:bg-inset/60">
            <span className="mt-0.5 font-mono text-[12px] text-muted">0{i + 1}</span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="text-[15px] font-semibold transition-colors group-hover:text-signal-ink">{t(p.name)}</span>
                <span className="text-[12px] text-muted">{t(p.kind)}</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.tags.map((tag) => (
                  <span key={tag} className="rounded-md bg-inset px-2 py-0.5 text-[11px] font-medium text-ink-2">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <ArrowUpRight size={17} className="mt-0.5 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal-ink" />
            </Link>
          </li>
        ))}
      </ul>
    </Widget>
  );
}
