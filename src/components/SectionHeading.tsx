"use client";

import { ScrollZoom } from "@/components/ScrollZoom";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  headingId?: string;
  tone?: number;
  dense?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  dense = false,
}: SectionHeadingProps) {
  return (
    <ScrollZoom
      className={`section-heading${dense ? " is-dense" : ""}`}
      from={0.985}
      to={1}
    >
      <p className="section-kicker">{eyebrow}</p>
      <h2
        id={headingId}
        className="font-display mt-2 text-[length:var(--text-3xl)] font-bold leading-[1.02] tracking-tight text-foreground text-balance"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-2 max-w-xl text-[length:var(--text-lg)] font-medium leading-snug text-muted">
          {description}
        </p>
      ) : null}
    </ScrollZoom>
  );
}
