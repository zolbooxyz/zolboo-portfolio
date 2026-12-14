"use client";

import Widget from "@/components/Widget";
import Button from "@/components/ui/Button";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// Large-title intro in the apple.com voice: tinted eyebrow, two-tone headline,
// filled + plain buttons.
export default function Intro({ index, className = "" }: { index: number; className?: string }) {
  const { t, lang } = useLang();
  return (
    <Widget id="top" index={index} label="Intro" className={`flex flex-col justify-center p-7 md:p-10 ${className}`}>
      <div className="text-subhead font-semibold text-tint">{t(site.intro.eyebrow)}</div>
      <h1 className="mt-3 text-hero font-bold">
        {site.intro.headline[lang].map((part, i) => (
          <span key={i} className={part.hi ? "text-ink" : "text-ink-2"}>
            {part.t}
          </span>
        ))}
      </h1>
      <div className="mt-7 space-y-4 text-title-3 leading-[1.45] text-ink-2">
        {site.intro.body.map((p, i) => (
          <p key={i}>{t(p)}</p>
        ))}
      </div>
      <div className="mt-9 flex flex-wrap items-center gap-5">
        <Button href="#work">{t(site.intro.ctaWork)}</Button>
        <Button href="#contact" variant="plain">
          {t(site.intro.ctaContact)}
        </Button>
      </div>
    </Widget>
  );
}
