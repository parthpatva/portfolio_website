"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, MapPin } from "lucide-react";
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
  const orbitDrift = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const first = portfolio.name.split(" ")[0] ?? portfolio.name;
  const last = portfolio.name.split(" ").slice(1).join(" ");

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
      <div className="hero-landing__atmosphere" aria-hidden>
        <span className="hero-landing__wash hero-landing__wash--a" />
        <span className="hero-landing__wash hero-landing__wash--b" />
      </div>

      <motion.div
        className="hero-landing__frame"
        style={prefersReducedMotion ? undefined : { opacity: stageFade }}
      >
        <div className="hero-landing__status">
          <span className="hero-landing__live-dot" aria-hidden />
          Open for product work
          <span className="hero-landing__status-sep" aria-hidden />
          <MapPin className="size-3.5" aria-hidden />
          {portfolio.location}
        </div>

        <div className="hero-landing__stage">
          <motion.div
            className="hero-landing__orbit"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={prefersReducedMotion ? undefined : { y: orbitDrift }}
          >
            <HeroSkillOrbit />
          </motion.div>
        </div>

        <motion.div
          className="hero-landing__copy"
          variants={fadeUpStagger}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
        >
          <motion.p variants={fadeUp} className="hero-landing__role">
            {portfolio.role}
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="hero-landing__name"
          >
            {first}
            {last ? (
              <>
                {" "}
                <span className="hero-landing__name-last">{last}</span>
              </>
            ) : null}
          </motion.h1>

          <motion.p variants={fadeUp} className="hero-landing__lede">
            Builds the rails{" "}
            <span className="hero-landing__focus">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={FOCUS[focusIndex]}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 8, filter: "blur(4px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, y: -8, filter: "blur(4px)" }
                  }
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="hero-landing__focus-word"
                >
                  {FOCUS[focusIndex]}
                </motion.span>
              </AnimatePresence>
            </span>{" "}
            run on.
          </motion.p>

          <motion.div variants={fadeUp} className="hero-landing__actions">
            <button
              type="button"
              onClick={() =>
                smoothScrollTo("projects", Boolean(prefersReducedMotion))
              }
              className="btn-primary"
            >
              View work
              <ArrowDownRight className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() =>
                smoothScrollTo("contact", Boolean(prefersReducedMotion))
              }
              className="btn-secondary"
            >
              Get in touch
            </button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
