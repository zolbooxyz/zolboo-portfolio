"use client";

import { useState } from "react";
import Image from "next/image";
import { Copy, Github, Instagram, Facebook, Mail } from "lucide-react";
import Widget from "@/components/Widget";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

const ICONS = { github: Github, instagram: Instagram, facebook: Facebook } as const;

// contact-card widget: avatar, one line, quick actions, copyable email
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

  const action = "flex flex-col items-center gap-1 rounded-xl bg-inset py-2.5 text-[11px] font-medium text-ink-2 transition-colors hover:text-signal-ink";

  return (
    <Widget id="contact" index={index} label={t(site.contact.title)} className={`flex flex-col items-center p-6 text-center ${className}`}>
      <div className="relative h-16 w-16 overflow-hidden rounded-full">
        <Image src="/portrait.png" alt="" fill sizes="64px" className="object-cover object-top" />
      </div>
      <div className="mt-3 text-lg font-semibold">{site.name}</div>
      <p className="mt-1 text-[13px] leading-snug text-muted">{t(site.contact.line)}</p>

      <div className="mt-4 grid w-full grid-cols-4 gap-2">
        <a href={`mailto:${site.email}`} className={action}>
          <Mail size={17} />
          mail
        </a>
        {site.socials.map((s) => {
          const Icon = ICONS[s.id];
          return (
            <a key={s.id} href={s.href} target="_blank" rel="noopener noreferrer" className={action}>
              <Icon size={17} />
              {s.id}
            </a>
          );
        })}
      </div>

      <button
        onClick={copy}
        className="mt-3 flex w-full items-center justify-between rounded-xl bg-inset px-3 py-2.5 text-left transition-colors hover:bg-inset/70"
      >
        <span>
          <span className="block text-[11px] text-muted">email</span>
          <span className="text-[14px] font-medium text-signal-ink">{site.email}</span>
        </span>
        <span className="flex items-center gap-1 text-[11px] text-muted">
          {copied ? t(site.contact.copied) : <Copy size={15} aria-label={t(site.contact.copy)} />}
        </span>
      </button>
    </Widget>
  );
}
