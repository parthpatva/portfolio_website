"use client";

import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollZoom } from "@/components/ScrollZoom";

export function About() {
  const degree = portfolio.education.find((item) => item.id === "djsce");
  const oneThrive = portfolio.experience.find((role) => role.id === "onethrive");
  const shoutMedia = portfolio.experience.find(
    (role) => role.id === "shoutmedia",
  );

  const facts = [
    {
      label: "Now",
      value: portfolio.role,
      detail: portfolio.location,
    },
    {
      label: "Background",
      value: oneThrive
        ? `${oneThrive.role} · ${oneThrive.company}`
        : "Founding",
      detail: shoutMedia
        ? `Also founded ${shoutMedia.company}`
        : undefined,
    },
    {
      label: "Education",
      value: degree ? degree.credential : "B.Tech",
      detail:
        degree?.startYear && degree?.endYear
          ? `${degree.startYear} — ${degree.endYear}`
          : undefined,
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="site-section"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow="About"
          title={portfolio.aboutStatement}
          headingId="about-heading"
        />

        <ScrollZoom from={0.98} to={1}>
          <div className="site-measure space-y-3 text-base leading-relaxed text-muted sm:text-lg">
            <p>{portfolio.bio[0]}</p>
            <p>{portfolio.bio[1]}</p>
          </div>

          <div className="mt-7 grid gap-5 sm:grid-cols-3 sm:gap-[var(--grid-gap)]">
            {facts.map((fact) => (
              <article key={fact.label} className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  {fact.label}
                </p>
                <p className="font-display mt-1.5 text-base font-semibold leading-snug tracking-tight text-foreground sm:text-lg">
                  {fact.value}
                </p>
                {fact.detail ? (
                  <p className="mt-1 text-sm text-muted">{fact.detail}</p>
                ) : null}
              </article>
            ))}
          </div>
        </ScrollZoom>
      </div>
    </section>
  );
}
