"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Moon, Sun } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import { site } from "@/lib/site";

// floating pill nav + theme and language switches
export default function Nav() {
  const { t, lang, toggle } = useLang();
  const [light, setLight] = useState(false);
  const home = usePathname() === "/";
  const [active, setActive] = useState(home ? "top" : "work");

  useEffect(() => setLight(document.documentElement.classList.contains("light")), []);

  // highlight the section currently in view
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

  const btn =
    "grid h-10 w-10 place-items-center rounded-full border border-line/10 bg-widget/80 text-ink-2 backdrop-blur-xl transition-colors hover:text-ink";

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between gap-3 px-4 py-4 md:px-6">
      <button onClick={flipTheme} className={btn} aria-label={light ? "Dark mode" : "Light mode"}>
        {light ? <Moon size={17} /> : <Sun size={17} />}
      </button>

      <nav className="flex items-center gap-1 rounded-full border border-line/10 bg-widget/80 p-1 backdrop-blur-xl">
        {site.nav.map((n) => (
          <a
            key={n.id}
            href={home ? `#${n.id}` : `/#${n.id}`}
            className={`rounded-full px-3 py-2 text-[13px] font-medium transition-colors md:px-4 ${
              active === n.id ? "bg-inset text-ink" : "text-ink-2 hover:text-ink"
            }`}
          >
            {t(n.label)}
          </a>
        ))}
      </nav>

      <button onClick={toggle} className={`${btn} font-mono text-[12px] font-semibold`} aria-label="Switch language">
        {lang === "mn" ? "EN" : "MN"}
      </button>
    </header>
  );
}
