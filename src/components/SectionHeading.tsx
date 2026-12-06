"use client";

import { ScrollZoom } from "@/components/ScrollZoom";
import { stickerDot, stickerWash } from "@/lib/stickers";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  headingId?: string;
  tone?: number;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  tone = 0,
}: SectionHeadingProps) {
  const ink = stickerDot(tone);

  return (
    <ScrollZoom className="mb-6 max-w-3xl sm:mb-7" from={0.985} to={1}>
      <div className="flex items-center gap-3">
        <span
          className="inline-flex h-7 items-center rounded-md px-2.5 text-[0.7rem] font-bold tracking-[0.14em] text-foreground uppercase"
          style={{
            background: stickerWash(tone),
            color: ink,
            boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${ink} 18%, transparent)`,
          }}
        >
          {eyebrow}
        </span>
        <span
          className="h-px flex-1 max-w-[4.5rem]"
          style={{ background: `color-mix(in oklab, ${ink} 45%, transparent)` }}
          aria-hidden
        />
      </div>
      <h2
        id={headingId}
        className="font-display mt-3 text-[length:var(--text-3xl)] font-semibold leading-[1.05] tracking-tight text-foreground text-balance sm:mt-3.5"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-2.5 max-w-2xl text-[length:var(--text-md)] leading-relaxed text-muted sm:text-[length:var(--text-lg)]">
          {description}
        </p>
      ) : null}
    </ScrollZoom>
  );
}
