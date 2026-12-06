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
          <div className="site-grid">
            <div className="col-span-12 space-y-3 text-base leading-relaxed text-muted lg:col-span-7 sm:text-lg">
              <p>{portfolio.bio[0]}</p>
              <p>{portfolio.bio[1]}</p>
            </div>

            <div className="col-span-12 divide-y divide-border border-y border-border lg:col-span-5">
              {facts.map((fact) => (
                <article key={fact.label} className="py-2.5 first:pt-0 last:pb-0">
                  <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">
                    {fact.label}
                  </p>
                  <p className="font-display mt-1.5 text-lg font-semibold leading-snug tracking-tight text-foreground">
                    {fact.value}
                  </p>
                  {fact.detail ? (
                    <p className="mt-1 text-sm text-muted">{fact.detail}</p>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </ScrollZoom>
      </div>
    </section>
  );
}
