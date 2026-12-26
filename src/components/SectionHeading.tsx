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
  tone,
  dense = false,
}: SectionHeadingProps) {
  return (
    <header
      className={`section-heading${dense ? " is-dense" : ""}${
        tone ? ` tone-${tone}` : ""
      }`}
    >
      <p className="section-kicker">{eyebrow}</p>
      <h2 id={headingId} className="type-section text-foreground text-balance">
        {title}
      </h2>
      {description ? (
        <p className="type-lead section-heading__lede">{description}</p>
      ) : null}
    </header>
  );
}
