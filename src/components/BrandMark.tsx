import { portfolio } from "@/data/portfolio";

export function BrandMark() {
  return (
    <span
      aria-hidden
      className="font-display flex size-7 shrink-0 items-center justify-center rounded-full bg-foreground text-[12px] font-semibold text-background"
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
      <span className="font-display text-[1.05rem] font-semibold tracking-tight">
        {portfolio.name}
      </span>
    </span>
  );
}
