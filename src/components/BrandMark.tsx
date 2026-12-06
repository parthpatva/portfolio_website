import { portfolio } from "@/data/portfolio";

export function BrandMark() {
  return (
    <span
      aria-hidden
      className="font-display flex size-8 shrink-0 items-center justify-center rounded-[0.65rem] text-[14px] font-bold text-white shadow-soft"
      style={{
        background:
          "linear-gradient(135deg, var(--sticker-coral), var(--sticker-violet) 55%, var(--sticker-sky))",
      }}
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
      <span className="font-display text-[1.1rem] font-semibold tracking-tight">
        {portfolio.name}
      </span>
    </span>
  );
}
