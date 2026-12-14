"use client";

import Image from "next/image";
import Widget from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// Photos "Featured" widget: full-bleed photo, caption on a soft bottom scrim
export default function Portrait({ index, className = "" }: { index: number; className?: string }) {
  const { t } = useLang();
  return (
    <Widget index={index} label="Portrait" className={`group min-h-[280px] ${className}`}>
      <Image
        src="/portrait.png"
        alt="Zolboo"
        fill
        priority
        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
        className="object-cover object-top transition-transform duration-700 ease-ios group-hover:scale-[1.03]"
      />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute bottom-4 left-5 text-white">
        <div className="text-caption-1 font-semibold uppercase tracking-wide opacity-80">{t(site.intro.photo)}</div>
        <div className="text-body font-semibold">Ulaanbaatar</div>
      </div>
    </Widget>
  );
}
