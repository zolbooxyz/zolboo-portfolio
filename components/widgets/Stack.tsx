"use client";

import {
  BarChart3, Boxes, Code2, Database, Layers, Network, Workflow, Zap, type LucideIcon,
} from "lucide-react";
import AppIcon, { type Tone } from "@/components/AppIcon";
import Widget, { WidgetTitle } from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// Home-screen grid: each tool is a generic gradient "app icon" (never a real
// logo) grouped like App Library folders.
const GLYPHS: Record<string, { icon: LucideIcon; tone: Tone }> = {
  SPSS: { icon: BarChart3, tone: "blue" },
  SQL: { icon: Database, tone: "indigo" },
  ERD: { icon: Network, tone: "purple" },
  "User flow": { icon: Workflow, tone: "orange" },
  "Next.js": { icon: Layers, tone: "gray" },
  TypeScript: { icon: Code2, tone: "blue" },
  Supabase: { icon: Zap, tone: "green" },
  Docker: { icon: Boxes, tone: "blue" },
};

export default function Stack({ index, className = "" }: { index: number; className?: string }) {
  const { t } = useLang();
  return (
    <Widget index={index} label={t(site.stack.title)} className={`flex flex-col p-5 ${className}`}>
      <WidgetTitle tint="text-blue">{t(site.stack.title)}</WidgetTitle>
      <div className="mt-4 grid items-start gap-4 sm:grid-cols-3">
        {site.stack.groups.map((g) => (
          <div key={g.name.en}>
            <div className="rounded-[22px] bg-inset p-3.5">
            <div className="grid grid-cols-2 gap-x-2 gap-y-3">
              {g.tools.map((tool) => {
                const glyph = GLYPHS[tool] ?? { icon: Layers, tone: "gray" as Tone };
                return (
                  <div key={tool} className="flex flex-col items-center gap-1">
                    <AppIcon icon={glyph.icon} tone={glyph.tone} size={48} />
                    <span className="max-w-full truncate text-caption-2 text-ink-2">{tool}</span>
                  </div>
                );
              })}
            </div>
            </div>
            <div className="mt-2 text-center text-footnote font-medium text-ink-2">{t(g.name)}</div>
          </div>
        ))}
      </div>
    </Widget>
  );
}
