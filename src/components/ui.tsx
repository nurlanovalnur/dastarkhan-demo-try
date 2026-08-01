import { clsx } from "clsx";
import type { ReactNode } from "react";

export function Button({
  children,
  variant = "primary",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger" }) {
  return (
    <button
      className={clsx(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-[14px] px-4 py-2 text-sm font-extrabold transition duration-200",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-terracotta text-white shadow-[0_10px_22px_rgba(214,90,43,0.22)] hover:bg-[#bd4820]",
        variant === "secondary" && "border border-line bg-[#fffdf8] text-forest shadow-sm hover:border-gold",
        variant === "ghost" && "text-forest hover:bg-mint",
        variant === "danger" && "border border-[#d9b7a9] bg-[#fff6f1] text-[#a13e2a] hover:bg-[#ffe9df]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={clsx("rounded-[18px] border border-line bg-cream shadow-[0_16px_44px_rgba(29,36,31,0.08)]", className)}>{children}</div>;
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "green" | "gold" | "danger" }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-bold",
        tone === "neutral" && "border-line bg-[#f1eadf] text-[#675d51]",
        tone === "green" && "border-[#b9d0bf] bg-mint text-forest",
        tone === "gold" && "border-[#e0c985] bg-[#fff4cf] text-[#76570e]",
        tone === "danger" && "border-[#e6b5a5] bg-[#fff0e9] text-[#9b3d25]"
      )}
    >
      {children}
    </span>
  );
}

export function Field({
  label,
  children,
  hint
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-ink">
      <span>{label}</span>
      {children}
      {hint ? <span className="text-xs font-medium text-[#7c7165]">{hint}</span> : null}
    </label>
  );
}

export const inputClass =
  "min-h-11 w-full rounded-[13px] border border-line bg-[#fffdf8] px-3 py-2 text-sm font-semibold text-ink shadow-sm outline-none transition placeholder:text-[#9b9287] focus:border-gold";

export function Skeleton({ className }: { className?: string }) {
  return <div className={clsx("animate-pulse rounded-xl bg-[#eadfce]", className)} />;
}
