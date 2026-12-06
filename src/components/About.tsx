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
      className="site-section border-t border-border"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow="About"
          title={portfolio.aboutStatement}
          description={`${portfolio.bio[0]} ${portfolio.bio[1]}`}
          headingId="about-heading"
        />

        <ScrollZoom from={0.97} to={1}>
          <ul className="geo-list">
            {facts.map((fact) => (
              <li key={fact.label} className="geo-row geo-row-split">
                <p className="geo-meta geo-meta-accent">{fact.label}</p>
                <div className="min-w-0">
                  <p className="font-display text-lg font-bold leading-snug tracking-tight text-foreground">
                    {fact.value}
                  </p>
                  {fact.detail ? (
                    <p className="mt-1.5 text-sm text-muted">{fact.detail}</p>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </ScrollZoom>
      </div>
    </section>
  );
}
