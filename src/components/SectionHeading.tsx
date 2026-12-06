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
    <ScrollZoom className="mb-4 max-w-3xl" from={0.985} to={1}>
      <div className="section-kicker">
        <span className="section-kicker__mark" aria-hidden />
        <span>{eyebrow}</span>
      </div>
      <h2
        id={headingId}
        className="font-display mt-2 text-[length:var(--text-3xl)] font-semibold leading-[1.05] tracking-tight text-foreground text-balance"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-2 max-w-xl text-[length:var(--text-md)] leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
    </ScrollZoom>
  );
}
