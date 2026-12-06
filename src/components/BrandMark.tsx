import { portfolio } from "@/data/portfolio";

/** Diamond clearance stamp — Wire Desk monogram. */
export function BrandMark() {
  return (
    <span
      aria-hidden
      className="font-display relative flex size-7 shrink-0 items-center justify-center"
    >
      <span className="absolute inset-[3px] rotate-45 bg-accent" />
      <span className="relative z-[1] text-[12px] font-bold leading-none text-white dark:text-[#070b10]">
        {portfolio.name.charAt(0)}
      </span>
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
