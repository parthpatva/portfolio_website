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
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            <p>{portfolio.bio[0]}</p>
            <p>{portfolio.bio[1]}</p>
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-3 sm:gap-8">
            {facts.map((fact) => (
              <article key={fact.label}>
                <p className="text-sm font-semibold text-accent">{fact.label}</p>
                <p className="font-display mt-2 text-lg font-semibold leading-snug tracking-tight text-foreground">
                  {fact.value}
                </p>
                {fact.detail ? (
                  <p className="mt-1.5 text-sm text-muted">{fact.detail}</p>
                ) : null}
              </article>
            ))}
          </div>
        </ScrollZoom>
      </div>
    </section>
  );
}
