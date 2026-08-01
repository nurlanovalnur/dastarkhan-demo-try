import Link from "next/link";

export function Ornament({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M32 6c5 10 12 17 26 20-12 5-19 12-23 27-5-11-12-18-27-21 13-6 20-13 24-26Z" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      <path d="M23 37c5 3 8 7 10 15 3-6 7-9 15-11-6-3-9-7-11-15-3 6-7 9-14 11Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 text-forest" aria-label="Dastarkhan home">
      <Ornament className="h-9 w-9 text-gold" />
      <span className="grid leading-none">
        <span className="font-display text-3xl font-bold tracking-normal">Dastarkhan</span>
        {!compact ? <span className="text-xs font-semibold text-[#7a6f61]">Beautiful tables. Memorable moments.</span> : null}
      </span>
    </Link>
  );
}
