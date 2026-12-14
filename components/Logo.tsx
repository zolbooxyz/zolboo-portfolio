// brand wordmark. size comes from the caller's className.
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-sans font-extrabold tracking-tight text-current ${className}`}>
      zolboo<span className="text-signal">.xyz</span>
    </span>
  );
}
