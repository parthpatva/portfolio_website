"use client";

import { motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { appleTween } from "@/lib/motion";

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
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={appleTween(0.4)}
          className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-accent"
        >
          <span
            aria-hidden
            className="h-px w-8 shrink-0"
            style={{
              background:
                "linear-gradient(90deg, var(--accent), var(--accent-2))",
            }}
          />
          About
        </motion.p>

        <h2 id="about-heading" className="sr-only">
          About
        </h2>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={appleTween(0.45)}
          className="font-display mt-5 max-w-3xl text-[clamp(1.55rem,3.6vw,2.55rem)] font-semibold leading-[1.18] tracking-tight text-foreground"
        >
          {portfolio.aboutStatement}
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={appleTween(0.45)}
          className="mt-8 grid max-w-2xl gap-3 text-base leading-relaxed text-muted lg:text-lg"
        >
          <p>{portfolio.bio[0]}</p>
          <p>{portfolio.bio[1]}</p>
        </motion.div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3 sm:gap-5">
          {facts.map((fact, i) => (
            <motion.article
              key={fact.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{
                ...appleTween(0.4),
                delay: prefersReducedMotion ? 0 : i * 0.04,
              }}
              className="rounded-[1.25rem] border border-border bg-elevated p-5 sm:p-6"
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                {fact.label}
              </p>
              <p className="font-display mt-3 text-lg font-semibold leading-snug tracking-tight text-foreground">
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
