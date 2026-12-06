"use client";

import { portfolio } from "@/data/portfolio";
import { ScrollInkText } from "@/components/ScrollInkText";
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
      tone: "sky" as const,
    },
    {
      label: "Background",
      value: oneThrive
        ? `${oneThrive.role} · ${oneThrive.company}`
        : "Founding",
      detail: shoutMedia
        ? `Also founded ${shoutMedia.company}`
        : undefined,
      tone: "teal" as const,
    },
    {
      label: "Education",
      value: degree ? degree.credential : "B.Tech",
      detail:
        degree?.startYear && degree?.endYear
          ? `${degree.startYear} — ${degree.endYear}`
          : undefined,
      tone: "amber" as const,
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="site-section about-section"
    >
      <div className="site-shell site-shell--wide">
        <header className="about-hero">
          <p className="section-kicker">About</p>
          <ScrollInkText
            as="h2"
            id="about-heading"
            text={portfolio.aboutStatement}
            className="about-hero__title"
            offset={["start 0.95", "start 0.22"]}
          />
        </header>

        <div className="about-body">
          <div className="about-body__copy">
            {portfolio.bio.map((paragraph) => (
              <ScrollInkText
                key={paragraph}
                as="p"
                text={paragraph}
                className="about-body__line"
                offset={["start 0.92", "start 0.4"]}
              />
            ))}
          </div>

          <ScrollZoom from={0.98} to={1} className="about-body__facts">
            {facts.map((fact) => (
              <article
                key={fact.label}
                className={`about-tile about-tile--${fact.tone}`}
              >
                <p className="about-tile__label">{fact.label}</p>
                <p className="about-tile__value">{fact.value}</p>
                {fact.detail ? (
                  <p className="about-tile__detail">{fact.detail}</p>
                ) : null}
              </article>
            ))}
          </ScrollZoom>
        </div>
      </div>
    </section>
  );
}
