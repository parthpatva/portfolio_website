import { portfolio } from "@/data/portfolio";

export function BrandMark() {
  return (
    <span
      aria-hidden
      className="font-display flex size-7 shrink-0 items-center justify-center rounded-[0.55rem] text-[13px] font-semibold text-white"
      style={{
        background:
          "linear-gradient(135deg, var(--sticker-coral) 0%, var(--sticker-violet) 55%, var(--sticker-sky) 100%)",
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
      <span className="font-display text-[1.05rem] font-semibold tracking-tight">
        {portfolio.name}
      </span>
    </span>
  );
}
