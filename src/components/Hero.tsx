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

const TICKER = [
  "Spring Boot",
  "Kafka",
  "Angular",
  "Flutter",
  "NestJS",
  "Java 21",
  "PostgreSQL",
  "Systems Design",
  "Veefin",
  "OneThrive",
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [focusIndex, setFocusIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const stageFade = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const orbitDrift = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const wordmarkShift = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const first = portfolio.name.split(" ")[0] ?? portfolio.name;
  const last = portfolio.name.split(" ").slice(1).join(" ") || first;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setFocusIndex((i) => (i + 1) % FOCUS.length);
    }, 2800);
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
        <span className="hero-landing__wash hero-landing__wash--teal" />
        <span className="hero-landing__wash hero-landing__wash--sky" />
        <span className="hero-landing__wash hero-landing__wash--amber" />
        <span className="hero-landing__plane" />
        <span className="hero-landing__grain" />
      </div>

      <motion.div
        className="hero-landing__frame"
        style={prefersReducedMotion ? undefined : { opacity: stageFade }}
      >
        <header className="hero-landing__rail">
          <p className="hero-landing__index">
            <span>01</span>
            <span aria-hidden>/</span>
            <span>Signal</span>
          </p>
          <p className="hero-landing__role">{portfolio.role}</p>
          <p className="hero-landing__live">
            <span className="hero-landing__live-dot" aria-hidden />
            Open for product work
          </p>
        </header>

        <div className="hero-landing__stage">
          <motion.p
            className="hero-landing__spine"
            aria-hidden
            style={prefersReducedMotion ? undefined : { y: wordmarkShift }}
          >
            {first}
          </motion.p>

          <motion.h1
            id="hero-heading"
            className="hero-landing__ghost"
            style={prefersReducedMotion ? undefined : { y: wordmarkShift }}
          >
            <span className="sr-only">{portfolio.name}</span>
            <span aria-hidden>{last}</span>
          </motion.h1>

          <motion.div
            className="hero-landing__orbit"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={prefersReducedMotion ? undefined : { y: orbitDrift }}
          >
            <HeroSkillOrbit />
          </motion.div>

          <aside className="hero-landing__meta" aria-label="Location">
            <MapPin className="size-3.5" aria-hidden />
            <span>{portfolio.location}</span>
            <span aria-hidden className="hero-landing__meta-rule" />
            <span>’26</span>
          </aside>
        </div>

        <motion.div
          className="hero-landing__dock"
          variants={fadeUpStagger}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
        >
          <motion.div variants={fadeUp} className="hero-landing__manifesto">
            <p className="hero-landing__lede">
              Builds the rails{" "}
              <span className="hero-landing__focus">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={FOCUS[focusIndex]}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, y: 10, filter: "blur(5px)" }
                    }
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, y: -10, filter: "blur(5px)" }
                    }
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="hero-landing__focus-word"
                  >
                    {FOCUS[focusIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>{" "}
              run on.
            </p>
          </motion.div>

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

        <div className="hero-landing__ticker" aria-hidden>
          <div
            className={`hero-landing__ticker-track${
              prefersReducedMotion ? " is-static" : ""
            }`}
          >
            {[...TICKER, ...TICKER].map((item, i) => (
              <span key={`${item}-${i}`}>
                {item}
                <span className="hero-landing__ticker-dot" />
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="hero-landing__scroll"
          onClick={() =>
            smoothScrollTo("about", Boolean(prefersReducedMotion))
          }
          aria-label="Scroll to about"
        >
          <span className="hero-landing__scroll-line" aria-hidden />
          <span>Enter</span>
        </button>
      </motion.div>
    </section>
  );
}
