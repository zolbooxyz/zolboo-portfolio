import Logo from "@/components/Logo";
import Button from "@/components/ui/Button";

// 404 framed as a broken flow: the connector leads to a node that isn't there.
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-6 text-center">
      <div className="label">ERR · node not found</div>
      <div className="mt-6 flex items-center gap-3">
        <span className="rounded-tile bg-widget px-4 py-2 font-mono text-subhead shadow-widget">/</span>
        <span className="h-px w-16 border-t-2 border-dashed border-tint" aria-hidden />
        <span className="rounded-tile border-2 border-dashed border-tint px-4 py-2 font-mono text-subhead text-tint">404</span>
      </div>
      <h1 className="mt-8 text-large-title font-bold tracking-tight">Энэ хуудас олдсонгүй</h1>
      <p className="mt-3 text-body text-ink-2">This page isn&apos;t part of the model.</p>
      <Button href="/" className="mt-8">
        Нүүр хуудас
      </Button>
      <Logo className="mt-12 text-body text-ink" />
    </main>
  );
}
