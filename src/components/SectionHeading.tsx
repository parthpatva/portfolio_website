"use client";

import { ScrollZoom } from "@/components/ScrollZoom";
import { stickerDot } from "@/lib/stickers";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  headingId?: string;
  /** Cycles sticker color for the eyebrow dot */
  tone?: number;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  tone = 0,
}: SectionHeadingProps) {
  return (
    <ScrollZoom className="mb-12 max-w-3xl sm:mb-14" from={0.98} to={1}>
      <p className="rail-label">
        <span
          className="rail-dot"
          style={{ background: stickerDot(tone) }}
          aria-hidden
        />
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className="font-display mt-3 text-[clamp(2rem,4.5vw,3.1rem)] font-semibold leading-[1.08] tracking-tight text-foreground text-balance"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          {description}
        </p>
      ) : null}
    </ScrollZoom>
  );
}
