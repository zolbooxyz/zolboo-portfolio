"use client";

import { Wrench } from "lucide-react";
import Widget, { WidgetTitle } from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

export default function Stack({ index, className = "" }: { index: number; className?: string }) {
  const { t } = useLang();
  return (
    <Widget index={index} label={t(site.stack.title)} className={`flex flex-col p-6 ${className}`}>
      <WidgetTitle icon={<Wrench size={16} className="text-signal" />}>{t(site.stack.title)}</WidgetTitle>
      <div className="mt-5 space-y-4">
        {site.stack.groups.map((g) => (
          <div key={g.name.en}>
            <div className="label mb-2">{t(g.name)}</div>
            <div className="flex flex-wrap gap-1.5">
              {g.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg bg-inset px-2.5 py-1 text-[13px] font-medium transition-colors hover:bg-signal hover:text-white"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Widget>
  );
}
