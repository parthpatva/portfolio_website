"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { HeroSkillOrbit } from "@/components/HeroSkillOrbit";

const FOCUS = [
  "FinTech platforms",
  "event-driven systems",
  "trade workflows",
  "AI-backed products",
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [focusIndex, setFocusIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const stageFade = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const orbitDrift = useTransform(scrollYProgress, [0, 1], [0, -10]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setFocusIndex((i) => (i + 1) % FOCUS.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="hero-landing"
    >
      <motion.div
        className="hero-landing__frame"
        variants={fadeUpStagger}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="show"
        style={prefersReducedMotion ? undefined : { opacity: stageFade }}
      >
        <motion.header variants={fadeUp} className="hero-landing__top">
          <p className="hero-landing__role">
            {portfolio.role}
            <span aria-hidden>·</span>
            {portfolio.location}
          </p>
          <h1 id="hero-heading" className="hero-landing__name">
            {portfolio.name}
          </h1>
        </motion.header>

        <motion.div
          className="hero-landing__stage"
          variants={fadeUp}
          style={prefersReducedMotion ? undefined : { y: orbitDrift }}
        >
          <HeroSkillOrbit />
        </motion.div>

        <motion.div variants={fadeUp} className="hero-landing__floor">
          <p className="hero-landing__lede">
            Builds the rails{" "}
            <span className="hero-landing__focus">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={FOCUS[focusIndex]}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 6 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, y: -6 }
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="hero-landing__focus-word"
                >
                  {FOCUS[focusIndex]}
                </motion.span>
              </AnimatePresence>
            </span>{" "}
            run on.
          </p>
          <div className="hero-landing__actions">
            <button
              type="button"
              onClick={() =>
                smoothScrollTo("experience", Boolean(prefersReducedMotion))
              }
              className="btn-primary"
            >
              See experience
              <ArrowDownRight className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() =>
                smoothScrollTo("projects", Boolean(prefersReducedMotion))
              }
              className="btn-secondary"
            >
              View work
            </button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
