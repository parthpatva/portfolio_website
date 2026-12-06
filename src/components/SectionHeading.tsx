"use client";

import { ScrollZoom } from "@/components/ScrollZoom";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  headingId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
}: SectionHeadingProps) {
  return (
    <ScrollZoom className="mb-12 max-w-3xl sm:mb-14" from={0.98} to={1}>
      <p className="text-sm font-semibold text-accent">{eyebrow}</p>
      <h2
        id={headingId}
        className="font-display mt-3 text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.1] tracking-tight text-foreground text-balance"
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
