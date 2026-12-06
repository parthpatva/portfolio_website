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
    <ScrollZoom className="mb-5 max-w-3xl" from={0.985} to={1}>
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
        className="font-display mt-2 text-[length:var(--text-3xl)] font-semibold leading-[1.08] tracking-tight text-foreground text-balance"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-2 text-[length:var(--text-md)] leading-relaxed text-muted sm:text-[length:var(--text-lg)]">
          {description}
        </p>
      ) : null}
    </ScrollZoom>
  );
}
