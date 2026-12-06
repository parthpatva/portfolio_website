"use client";

import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollZoom } from "@/components/ScrollZoom";
import { stickerDot, stickerWash } from "@/lib/stickers";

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
          <div className="site-grid">
            <div className="col-span-12 space-y-3 text-base leading-relaxed text-muted lg:col-span-7 sm:text-lg">
              <p>{portfolio.bio[0]}</p>
              <p>{portfolio.bio[1]}</p>
            </div>

            <div className="col-span-12 grid gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              {facts.map((fact) => (
                <article
                  key={fact.label}
                  className="rounded-soft-md px-4 py-3"
                  style={{ background: stickerWash(fact.tone) }}
                >
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-foreground/70">
                    <span
                      className="size-1.5 rounded-full"
                      style={{ background: stickerDot(fact.tone) }}
                      aria-hidden
                    />
                    {fact.label}
                  </p>
                  <p className="font-display mt-1.5 text-base font-semibold leading-snug tracking-tight text-foreground">
                    {fact.value}
                  </p>
                  {fact.detail ? (
                    <p className="mt-1 text-sm text-foreground/65">
                      {fact.detail}
                    </p>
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
