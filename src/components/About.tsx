"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { appleSpring } from "@/lib/motion";

function RevealWord({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span style={{ opacity, y }} className="inline-block">
      {word}&nbsp;
    </motion.span>
  );
}

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const pinRef = useRef<HTMLDivElement>(null);
  const factsRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ["start start", "end end"],
  });
  const pinProgress = useSpring(scrollYProgress, appleSpring);

  const { scrollYProgress: factsProgressRaw } = useScroll({
    target: factsRef,
    offset: ["start end", "end start"],
  });
  const factsProgress = useSpring(factsProgressRaw, appleSpring);
  const cardYOuter = useTransform(
    factsProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [56, -56],
  );
  const cardYMiddle = useTransform(
    factsProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [96, -96],
  );
  const cardY = [cardYOuter, cardYMiddle, cardYOuter];
  const glowY = useTransform(
    pinProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [60, -60],
  );
  const glowScale = useTransform(
    pinProgress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [0.9, 1.2],
  );

  const words = portfolio.aboutStatement.split(" ");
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

  const statement = (
    <p className="font-display max-w-4xl text-[clamp(1.8rem,4.6vw,3.3rem)] font-semibold leading-[1.14] tracking-tightest text-foreground">
      {prefersReducedMotion
        ? portfolio.aboutStatement
        : words.map((word, i) => (
            <RevealWord
              key={`${word}-${i}`}
              word={word}
              progress={pinProgress}
              range={[i / words.length, Math.min(1, (i + 1.5) / words.length)]}
            />
          ))}
    </p>
  );

  return (
    <section id="about" aria-labelledby="about-heading" className="relative">
      <h2 id="about-heading" className="sr-only">
        About
      </h2>

      {prefersReducedMotion ? (
        <div className="site-shell py-[var(--section-y)]">
          <p className="text-sm font-medium tracking-wide text-accent">About</p>
          <div className="mt-6">{statement}</div>
        </div>
      ) : (
        <div ref={pinRef} className="relative h-[190vh]">
          <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden pt-[var(--nav-h)]">
            <motion.div
              aria-hidden
              style={{ y: glowY, scale: glowScale }}
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]"
            />
            <div className="site-shell">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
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
              <div className="mt-6">{statement}</div>
            </div>
          </div>
        </div>
      )}

      <div ref={factsRef} className="site-shell relative pb-[var(--section-y)]">
        <div className="grid max-w-2xl gap-3 text-base leading-relaxed text-muted lg:text-lg">
          <p>{portfolio.bio[0]}</p>
          <p>{portfolio.bio[1]}</p>
        </div>
        <div className="mt-20 grid gap-4 sm:grid-cols-3 sm:gap-5">
          {facts.map((fact, i) => (
            <motion.article
              key={fact.label}
              style={{ y: cardY[i] }}
              className="apple-card rounded-[1.5rem] border border-border bg-elevated/40 p-6 will-change-transform"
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
