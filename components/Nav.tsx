"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { motionTokens } from "@/lib/motion";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// iOS segmented control as the nav (sliding thumb), with round glass buttons
// for appearance and language on either side.
export default function Nav() {
  const { t, lang, toggle } = useLang();
  const [light, setLight] = useState(false);
  const path = usePathname();
  const home = path === "/";
  const [active, setActive] = useState(home ? "top" : path.startsWith("/study") ? "study" : "work");

  useEffect(() => setLight(document.documentElement.classList.contains("light")), []);

  // highlight the section in view
  useEffect(() => {
    const els = site.nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const flipTheme = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {}
  };

  const round = "material grid h-10 w-10 place-items-center rounded-full text-ink press";

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between gap-3 px-4 py-4 md:px-6">
      <button onClick={flipTheme} className={round} aria-label={light ? "Dark appearance" : "Light appearance"}>
        {light ? <Moon size={18} /> : <Sun size={18} />}
      </button>

      <nav className="material rounded-full p-1">
        <div className="flex items-center rounded-full bg-fill/20">
          {site.nav.map((n) => {
            const on = active === n.id;
            return (
              <a
                key={n.id}
                href={"href" in n ? n.href : home ? `#${n.id}` : `/#${n.id}`}
                onClick={() => setActive(n.id)}
                className={`relative rounded-full px-3 py-1.5 text-footnote font-semibold transition-colors max-sm:px-2.5 md:px-5 ${n.id === "journey" ? "max-sm:hidden" : ""} ${on ? "text-ink" : "text-ink-2 hover:text-ink"}`}
              >
                {on && (
                  <motion.span
                    layoutId="seg-thumb"
                    className="absolute inset-0.5 rounded-full bg-thumb shadow-thumb"
                    transition={motionTokens.snappy}
                  />
                )}
                <span className="relative">{t(n.label)}</span>
              </a>
            );
          })}
        </div>
      </nav>

      <button onClick={toggle} className={`${round} text-caption-1 font-semibold`} aria-label="Switch language">
        {lang === "mn" ? "EN" : "MN"}
      </button>
    </header>
  );
}
