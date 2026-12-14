import Link from "next/link";
import Logo from "@/components/Logo";

// 404 framed as a broken flow: the connector leads to a node that isn't there.
export default function NotFound() {
  return (
    <main className="canvas flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="label">ERR · node not found</div>
      <div className="mt-6 flex items-center gap-3">
        <span className="rounded-md border border-line bg-card px-4 py-2 font-mono text-sm shadow-node">/</span>
        <span className="h-px w-16 border-t-2 border-dashed border-signal" aria-hidden />
        <span className="rounded-md border-2 border-dashed border-signal px-4 py-2 font-mono text-sm text-signal-ink">404</span>
      </div>
      <h1 className="mt-8 text-4xl font-extrabold tracking-tight">
        Энэ хуудас <span className="font-serif font-normal italic">загварт</span> байхгүй
      </h1>
      <p className="mt-3 text-muted">This page isn&apos;t part of the model.</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-card transition-colors hover:bg-signal"
      >
        ← Нүүр хуудас
      </Link>
      <Logo className="mt-12 text-lg text-ink" />
    </main>
  );
}
