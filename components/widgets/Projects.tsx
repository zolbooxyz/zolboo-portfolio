"use client";

import { FolderOpen } from "lucide-react";
import Widget, { WidgetTitle } from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// selected work list; each row becomes a link once its /work/[slug] case study exists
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
          <li key={p.slug} className="group flex items-start gap-4 py-3.5">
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
          </li>
        ))}
      </ul>
      <div className="label pt-2">{t(site.projects.soon)}</div>
    </Widget>
  );
}
