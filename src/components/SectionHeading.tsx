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
    <ScrollZoom className="site-measure mb-7 sm:mb-9" from={0.985} to={1}>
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
        className="font-display mt-2 text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.05] tracking-tight text-foreground text-balance"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </ScrollZoom>
  );
}
