import { portfolio } from "@/data/portfolio";

/** Gradient monogram tile used wherever the brand appears. */
export function BrandMark() {
  return (
    <span
      aria-hidden
      className="font-display flex size-8 shrink-0 items-center justify-center rounded-[0.55rem] text-[15px] font-bold text-white shadow-[0_8px_20px_-6px_var(--accent)]"
      style={{
        background:
          "linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 130%)",
      }}
    >
      {portfolio.name.charAt(0)}
    </span>
  );
}

export function BrandWordmark({ className = "" }: { className?: string }) {
  const base = portfolio.siteName.replace(/\.com$/, "");
  return (
    <span
      className={`font-display inline-flex items-center gap-2.5 font-semibold tracking-tight text-foreground ${className}`}
    >
      <BrandMark />
      <span>
        {base}
        <span className="text-accent">.com</span>
      </span>
    </span>
  );
}
