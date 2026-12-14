"use client";

import { ChevronRight } from "lucide-react";
import Widget from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// Large-title intro in the apple.com voice: tinted eyebrow, two-tone headline,
// filled + plain buttons.
export default function Intro({ index, className = "" }: { index: number; className?: string }) {
  const { t, lang } = useLang();
  return (
    <Widget id="top" index={index} label="Intro" className={`flex flex-col p-7 md:p-10 ${className}`}>
      <div className="text-[15px] font-semibold text-tint">{t(site.intro.eyebrow)}</div>
      <h1 className="mt-3 text-[clamp(2.4rem,4.6vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.022em]">
        {site.intro.headline[lang].map((part, i) => (
          <span key={i} className={part.hi ? "text-ink" : "text-ink-2"}>
            {part.t}
          </span>
        ))}
      </h1>
      <div className="mt-7 space-y-4 text-[19px] leading-[1.45] text-ink-2">
        {site.intro.body.map((p, i) => (
          <p key={i}>{t(p)}</p>
        ))}
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-5 pt-9">
        <a
          href="#work"
          className="rounded-full bg-tint px-6 py-3 text-[17px] font-medium text-white transition-[filter,transform] hover:brightness-110 active:scale-95"
        >
          {t(site.intro.ctaWork)}
        </a>
        <a href="#contact" className="group flex items-center text-[17px] font-medium text-tint">
          {t(site.intro.ctaContact)}
          <ChevronRight size={19} className="transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </Widget>
  );
}
