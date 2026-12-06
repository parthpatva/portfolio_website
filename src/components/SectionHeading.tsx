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
    <ScrollZoom className="mb-6 max-w-3xl sm:mb-7" from={0.985} to={1}>
      <p className="text-[0.7rem] font-semibold tracking-[0.16em] text-muted uppercase">
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className="font-display mt-2.5 text-[length:var(--text-3xl)] font-semibold leading-[1.05] tracking-tight text-foreground text-balance"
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
