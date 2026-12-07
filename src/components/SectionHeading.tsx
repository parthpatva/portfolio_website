"use client";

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
    <header className={`section-heading${dense ? " is-dense" : ""}`}>
      <p className="section-kicker">{eyebrow}</p>
      <h2 id={headingId} className="type-section mt-2 text-foreground text-balance">
        {title}
      </h2>
      {description ? <p className="type-lead mt-2 max-w-xl">{description}</p> : null}
    </header>
  );
}
