"use client";

import { motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { calmTween } from "@/lib/motion";

export function About() {
  const prefersReducedMotion = useReducedMotion();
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
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={calmTween(0.35)}
          className="text-xs font-semibold uppercase tracking-[0.14em] text-accent"
        >
          About
        </motion.p>

        <motion.h2
          id="about-heading"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={calmTween(0.4)}
          className="font-display mt-4 max-w-3xl text-[clamp(1.65rem,3.6vw,2.55rem)] font-bold leading-[1.18] tracking-tight text-foreground"
        >
          {portfolio.aboutStatement}
        </motion.h2>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={calmTween(0.4)}
          className="mt-8 grid max-w-2xl gap-3 text-base leading-relaxed text-muted lg:text-lg"
        >
          <p>{portfolio.bio[0]}</p>
          <p>{portfolio.bio[1]}</p>
        </motion.div>

        <div className="mt-14 grid gap-0 border-t border-border sm:grid-cols-3">
          {facts.map((fact, i) => (
            <motion.article
              key={fact.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{
                ...calmTween(0.35),
                delay: prefersReducedMotion ? 0 : i * 0.04,
              }}
              className={`border-border py-6 sm:border-r sm:px-6 sm:py-8 first:sm:pl-0 last:sm:border-r-0 last:sm:pr-0 ${
                i > 0 ? "border-t sm:border-t-0" : ""
              }`}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {fact.label}
              </p>
              <p className="font-display mt-3 text-lg font-bold leading-snug tracking-tight text-foreground">
                {fact.value}
              </p>
              {fact.detail ? (
                <p className="mt-2 text-sm text-muted">{fact.detail}</p>
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
