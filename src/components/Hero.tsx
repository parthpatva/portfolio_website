"use client";

import { useRef } from "react";
import {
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

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const stageFade = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const orbitDrift = useTransform(scrollYProgress, [0, 1], [0, -10]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="hero-landing"
    >
      <h1 id="hero-heading" className="sr-only">
        {portfolio.name}
      </h1>

      <motion.div
        className="hero-landing__frame"
        variants={fadeUpStagger}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="show"
        style={prefersReducedMotion ? undefined : { opacity: stageFade }}
      >
        <motion.div
          className="hero-landing__stage"
          variants={fadeUp}
          style={prefersReducedMotion ? undefined : { y: orbitDrift }}
        >
          <HeroSkillOrbit />
        </motion.div>

        <motion.div variants={fadeUp} className="hero-landing__floor">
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
