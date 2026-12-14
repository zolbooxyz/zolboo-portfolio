"use client";

import Image from "next/image";
import Widget from "@/components/Widget";

// portrait with a gentle zoom on hover and a live "available" badge
export default function Portrait({ index, className = "" }: { index: number; className?: string }) {
  return (
    <Widget index={index} label="Portrait" className={`group min-h-[260px] ${className}`}>
      <Image
        src="/portrait.png"
        alt="Zolboo"
        fill
        priority
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover object-top transition-transform duration-700 ease-reveal group-hover:scale-[1.04]"
      />
      <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/55 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur-md">
        <span className="h-2 w-2 animate-blink rounded-full bg-positive" />
        Ulaanbaatar
      </div>
    </Widget>
  );
}
