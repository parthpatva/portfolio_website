"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { HeroSkillOrbit } from "@/components/HeroSkillOrbit";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const sideMeta = `${portfolio.role} · ${portfolio.location}`;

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
      >
        <motion.div
          variants={fadeUp}
          className="hero-landing__rail hero-landing__rail--name"
        >
          <span className="hero-landing__rule" aria-hidden />
          <h1 id="hero-heading" className="hero-landing__side-text">
            {portfolio.name}
          </h1>
        </motion.div>

        <motion.div className="hero-landing__center" variants={fadeUp}>
          <div className="hero-landing__stage">
            <HeroSkillOrbit />
          </div>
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

        <motion.div
          variants={fadeUp}
          className="hero-landing__rail hero-landing__rail--meta"
        >
          <p className="hero-landing__side-text hero-landing__side-text--meta">
            {sideMeta}
          </p>
          <span className="hero-landing__rule" aria-hidden />
        </motion.div>
      </motion.div>
    </section>
  );
}
