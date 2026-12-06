"use client";

import { ScrollZoom } from "@/components/ScrollZoom";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** When set, becomes the visible h2 id for aria-labelledby */
  headingId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
}: SectionHeadingProps) {
  return (
    <ScrollZoom className="mb-10 max-w-2xl sm:mb-12" from={0.96} to={1}>
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className="font-display mt-3 text-[clamp(1.85rem,4vw,2.65rem)] font-bold leading-[1.1] tracking-[-0.02em] text-foreground text-balance"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </ScrollZoom>
  );
}
