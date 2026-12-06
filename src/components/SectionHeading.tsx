"use client";

import { ScrollZoom } from "@/components/ScrollZoom";
import { stickerDot } from "@/lib/stickers";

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
  return (
    <ScrollZoom className="mb-5 max-w-3xl sm:mb-6" from={0.985} to={1}>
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
        className="font-display mt-2 text-[clamp(1.85rem,4vw,2.65rem)] font-semibold leading-[1.08] tracking-tight text-foreground text-balance"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-2 text-base leading-relaxed text-muted sm:text-[1.05rem]">
          {description}
        </p>
      ) : null}
    </ScrollZoom>
  );
}
