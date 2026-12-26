"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { HeroSkillOrbit } from "@/components/HeroSkillOrbit";
import { SkillCosmos } from "@/components/SkillCosmos";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="hero" aria-labelledby="hero-heading" className="hero-panel hero-disc">
      <SkillCosmos />
      <motion.div
        className="hero-disc__body"
        variants={fadeUpStagger}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="show"
      >
        <motion.p variants={fadeUp} className="hero-disc__identity">
          <span className="hero-disc__name">{portfolio.name}</span>
          <span className="hero-disc__role">
            {portfolio.role} · {portfolio.location}
          </span>
        </motion.p>
        <motion.div variants={fadeUp}>
          <HeroSkillOrbit />
        </motion.div>
        <motion.h1
          id="hero-heading"
          variants={fadeUp}
          className="hero-panel__title"
        >
          <span className="sr-only">{portfolio.name}, </span>
          I build the systems{" "}
          <span className="hero-disc__hit">financial teams</span> run on.
        </motion.h1>
        <motion.div variants={fadeUp} className="hero-panel__actions">
          <button
            type="button"
            onClick={() =>
              smoothScrollTo("contact", Boolean(prefersReducedMotion))
            }
            className="btn-primary"
          >
            Let’s talk
            <ArrowUpRight className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() =>
              smoothScrollTo("experience", Boolean(prefersReducedMotion))
            }
            className="btn-secondary"
          >
            See the work
          </button>
        </motion.div>
        <div id="skill-now" className="skill-now-slot" />
      </motion.div>
    </section>
  );
}
