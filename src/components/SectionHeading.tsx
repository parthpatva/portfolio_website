"use client";

import { ScrollInkText } from "@/components/ScrollInkText";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  headingId?: string;
  tone?: number;
  dense?: boolean;
  /** Word-by-word Apple ink reveal on scroll. Default on. */
  ink?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  dense = false,
  ink = true,
}: SectionHeadingProps) {
  return (
    <header className={`section-heading${dense ? " is-dense" : ""}`}>
      <p className="section-kicker">{eyebrow}</p>
      {ink ? (
        <ScrollInkText
          as="h2"
          id={headingId}
          text={title}
          className="font-display mt-2 text-[length:var(--text-3xl)] font-bold leading-[1.02] tracking-tight text-foreground text-balance"
          offset={["start 0.95", "start 0.42"]}
        />
      ) : (
        <h2
          id={headingId}
          className="font-display mt-2 text-[length:var(--text-3xl)] font-bold leading-[1.02] tracking-tight text-foreground text-balance"
        >
          {title}
        </h2>
      )}
      {description ? (
        <p className="mt-2 max-w-xl text-[length:var(--text-lg)] font-medium leading-snug text-muted">
          {description}
        </p>
      ) : null}
    </header>
  );
}
