"use client";

import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollZoom } from "@/components/ScrollZoom";
import { stickerDot } from "@/lib/stickers";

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
      tone: 0,
    },
    {
      label: "Background",
      value: oneThrive
        ? `${oneThrive.role} · ${oneThrive.company}`
        : "Founding",
      detail: shoutMedia
        ? `Also founded ${shoutMedia.company}`
        : undefined,
      tone: 1,
    },
    {
      label: "Education",
      value: degree ? degree.credential : "B.Tech",
      detail:
        degree?.startYear && degree?.endYear
          ? `${degree.startYear} — ${degree.endYear}`
          : undefined,
      tone: 2,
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
          tone={1}
        />

        <ScrollZoom from={0.98} to={1}>
          <div className="site-measure space-y-4 text-lg leading-relaxed text-muted">
            <p>{portfolio.bio[0]}</p>
            <p>{portfolio.bio[1]}</p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-[var(--grid-gap)]">
            {facts.map((fact) => (
              <article key={fact.label} className="min-w-0">
                <p className="align-dot-row text-sm font-semibold text-muted">
                  <span
                    data-dot
                    className="size-2 rounded-full"
                    style={{ background: stickerDot(fact.tone) }}
                    aria-hidden
                  />
                  <span>{fact.label}</span>
                </p>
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
