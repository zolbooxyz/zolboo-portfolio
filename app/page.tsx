"use client";

import Nav from "@/components/Nav";
import Intro from "@/components/widgets/Intro";
import Portrait from "@/components/widgets/Portrait";
import Now from "@/components/widgets/Now";
import Process from "@/components/widgets/Process";
import Projects from "@/components/widgets/Projects";
import Journey from "@/components/widgets/Journey";
import Insight from "@/components/widgets/Insight";
import Contact from "@/components/widgets/Contact";
import Stack from "@/components/widgets/Stack";
import Logo from "@/components/Logo";

// Bento home. lg: 4 columns, every row fills exactly:
//   [ Intro 2×2   ][ Portrait ][ Now ]
//   [             ][ Process 2×1     ]
//   [ Projects 2×1 ][ Insight ][ Contact ]
//   [ Journey 2×1  ][ Stack 2×1         ]
export default function Home() {
  return (
    <>
      <Nav />
      <main className="mx-auto grid max-w-[1400px] grid-cols-1 gap-4 px-4 pb-10 md:grid-cols-2 md:px-6 lg:grid-cols-4 lg:auto-rows-[minmax(290px,auto)]">
        <Intro index={0} className="md:col-span-2 lg:row-span-2" />
        <Portrait index={1} />
        <Now index={2} />
        <Process index={3} className="md:col-span-2" />
        <Projects index={4} className="md:col-span-2" />
        <Insight index={5} />
        <Contact index={6} />
        <Journey index={7} className="md:col-span-2" />
        <Stack index={8} className="md:col-span-2" />
      </main>
      <footer className="flex items-center justify-center gap-2 pb-10 text-footnote text-muted">
        <Logo className="text-ink" /> · © {new Date().getFullYear()}
      </footer>
    </>
  );
}
