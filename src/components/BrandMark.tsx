import { portfolio } from "@/data/portfolio";

/** Compact monogram tile. */
export function BrandMark() {
  return (
    <span
      aria-hidden
      className="font-display flex size-7 shrink-0 items-center justify-center rounded-sm bg-accent text-[13px] font-bold leading-none text-white dark:text-[#080c11]"
    >
      {portfolio.name.charAt(0)}
    </span>
  );
}

export function BrandWordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-tight text-foreground ${className}`}
    >
      <BrandMark />
      <span className="font-display text-[1.05rem] font-bold tracking-tight">
        {portfolio.name}
      </span>
    </span>
  );
}
