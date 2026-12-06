"use client";

import { portfolio } from "@/data/portfolio";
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
      className="site-section relative border-t border-border"
    >
      <div className="site-shell">
        <ScrollZoom from={0.96} to={1}>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            About
          </p>

          <h2
            id="about-heading"
            className="font-display mt-4 max-w-3xl text-[clamp(1.65rem,3.6vw,2.55rem)] font-bold leading-[1.18] tracking-tight text-foreground"
          >
            {portfolio.aboutStatement}
          </h2>

          <div className="mt-8 grid max-w-2xl gap-3 text-base leading-relaxed text-muted lg:text-lg">
            <p>{portfolio.bio[0]}</p>
            <p>{portfolio.bio[1]}</p>
          </div>
        </ScrollZoom>

        <ScrollZoom
          from={0.97}
          to={1}
          className="mt-14 grid grid-cols-1 border-t border-border sm:grid-cols-3"
        >
          {facts.map((fact, i) => (
            <article
              key={fact.label}
              className={`border-border py-7 sm:px-6 sm:py-8 ${
                i > 0 ? "border-t sm:border-t-0 sm:border-l" : ""
              } ${i === 0 ? "sm:pl-0" : ""} ${
                i === facts.length - 1 ? "sm:pr-0" : ""
              }`}
            >
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
                {fact.label}
              </p>
              <p className="font-display mt-3 text-lg font-bold leading-snug tracking-tight text-foreground">
                {fact.value}
              </p>
              {fact.detail ? (
                <p className="mt-2 text-sm text-muted">{fact.detail}</p>
              ) : null}
            </article>
          ))}
        </ScrollZoom>
      </div>
    </section>
  );
}
