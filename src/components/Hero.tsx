"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { HeroSkillOrbit } from "@/components/HeroSkillOrbit";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const first = portfolio.name.split(" ")[0] ?? portfolio.name;
  const last = portfolio.name.split(" ").slice(1).join(" ");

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
          <div className="hero-landing__name-stack">
            <span className="hero-landing__mark" aria-hidden>
              PP
            </span>
            <h1 id="hero-heading" className="hero-landing__side-text">
              <span className="hero-landing__first">{first}</span>
              {last ? (
                <span className="hero-landing__last">{last}</span>
              ) : null}
            </h1>
          </div>
        </motion.div>

        <motion.div className="hero-landing__center" variants={fadeUp}>
          <div className="hero-landing__stage">
            <HeroSkillOrbit />
          </div>
          <div className="hero-landing__actions">
            <button
              type="button"
              onClick={() =>
                smoothScrollTo("contact", Boolean(prefersReducedMotion))
              }
              className="btn-primary"
            >
              <Mail className="size-4" aria-hidden />
              Get in touch
            </button>
            <button
              type="button"
              onClick={() =>
                smoothScrollTo("experience", Boolean(prefersReducedMotion))
              }
              className="btn-secondary"
            >
              See experience
              <ArrowDownRight className="size-4" aria-hidden />
            </button>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          className="hero-landing__rail hero-landing__rail--meta"
        >
          <div className="hero-landing__meta-stack">
            <p className="hero-landing__side-text hero-landing__side-text--meta">
              {portfolio.role}
            </p>
            <p className="hero-landing__loc">{portfolio.location}</p>
          </div>
          <span className="hero-landing__rule" aria-hidden />
        </motion.div>
      </motion.div>
    </section>
  );
}
