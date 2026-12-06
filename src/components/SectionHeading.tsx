"use client";

import { ScrollZoom } from "@/components/ScrollZoom";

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
}: SectionHeadingProps) {
  return (
    <ScrollZoom className="site-measure mb-6 sm:mb-7" from={0.985} to={1}>
      <p className="rail-label">{eyebrow}</p>
      <h2
        id={headingId}
        className="font-display mt-2 text-[clamp(1.75rem,3.8vw,2.5rem)] font-semibold leading-[1.08] tracking-tight text-foreground text-balance"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-2.5 text-base leading-relaxed text-muted sm:text-[1.05rem]">
          {description}
        </p>
      ) : null}
    </ScrollZoom>
  );
}
