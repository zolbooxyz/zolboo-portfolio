"use client";

import { ArrowRight } from "lucide-react";
import Widget from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

export default function Intro({ index, className = "" }: { index: number; className?: string }) {
  const { t, lang } = useLang();
  return (
    <Widget id="top" index={index} label="Intro" className={`flex flex-col p-7 md:p-9 ${className}`}>
      <h1 className="text-[clamp(2.1rem,4.4vw,3.6rem)] font-bold leading-[1.04] tracking-[-0.03em]">
        {site.intro.headline[lang].map((part, i) => (
          <span key={i} className={part.hi ? "text-ink" : "text-ink-2"}>
            {part.t}
          </span>
        ))}
      </h1>
      <div className="my-7 h-px bg-line/10" />
      <div className="space-y-4 text-[17px] leading-relaxed text-ink/85">
        {site.intro.body.map((p, i) => (
          <p key={i}>{t(p)}</p>
        ))}
      </div>
      <div className="mt-auto flex flex-wrap gap-3 pt-8">
        <a href="#work" className="group flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-semibold text-bg transition-colors hover:bg-signal hover:text-white">
          {t(site.intro.ctaWork)}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </a>
        <a href="#contact" className="rounded-full border border-line/15 px-5 py-3 text-[14px] font-semibold text-ink transition-colors hover:border-signal hover:text-signal-ink">
          {t(site.intro.ctaContact)}
        </a>
      </div>
    </Widget>
  );
}
