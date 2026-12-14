"use client";

import { useState } from "react";
import Image from "next/image";
import { Copy, Github, Instagram, Facebook, Mail } from "lucide-react";
import Widget from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

const ICONS = { github: Github, instagram: Instagram, facebook: Facebook } as const;

// Contacts card: avatar, name, action buttons, grouped email row
export default function Contact({ index, className = "" }: { index: number; className?: string }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const action =
    "flex flex-col items-center gap-1 rounded-xl bg-inset py-2.5 text-caption-2 font-medium text-tint transition-transform active:scale-95";

  return (
    <Widget id="contact" index={index} label={t(site.contact.title)} className={`flex flex-col items-center p-5 text-center ${className}`}>
      <div className="relative h-[72px] w-[72px] overflow-hidden rounded-full">
        <Image src="/portrait.png" alt="" fill sizes="72px" className="object-cover object-top" />
      </div>
      <div className="mt-2.5 text-title-2 font-semibold tracking-tight">{site.name}</div>
      <p className="mt-0.5 text-footnote leading-snug text-ink-2">{t(site.contact.line)}</p>

      <div className="mt-4 grid w-full grid-cols-4 gap-2">
        <a href={`mailto:${site.email}`} className={action}>
          <Mail size={19} strokeWidth={2.2} />
          mail
        </a>
        {site.socials.map((s) => {
          const Icon = ICONS[s.id];
          return (
            <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" className={action}>
              <Icon size={19} strokeWidth={2.2} />
              {s.id === "instagram" ? "insta" : s.id}
            </a>
          );
        })}
      </div>

      <button
        onClick={copy}
        className="mt-2 flex w-full items-center justify-between rounded-xl bg-inset px-3.5 py-2.5 text-left transition-transform active:scale-[0.98]"
      >
        <span className="min-w-0">
          <span className="block text-footnote">email</span>
          <span className="block truncate text-subhead text-tint">{site.email}</span>
        </span>
        <span className="shrink-0 text-caption-1 font-medium text-tint">
          {copied ? t(site.contact.copied) : <Copy size={17} aria-label={t(site.contact.copy)} />}
        </span>
      </button>
    </Widget>
  );
}
