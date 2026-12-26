"use client";

import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { SkillReel } from "@/components/SkillReel";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [first, ...rest] = portfolio.name.split(" ");

  return (
    <section id="hero" aria-labelledby="hero-heading" className="hero-pass">
      <div className="hero-pass__light" aria-hidden />
      <div className="hero-pass__bar hero-pass__bar--top" aria-hidden />
      <div className="hero-pass__bar hero-pass__bar--bottom" aria-hidden />
      <div className="hero-pass__frame">
        <p className="hero-pass__kicker">
          {portfolio.role} · {portfolio.location}
        </p>
        <h1 id="hero-heading" className="hero-pass__title">
          <span>{first}</span>
          <span>{rest.join(" ")}</span>
        </h1>
        <p className="hero-pass__line">
          I build the systems financial teams run on.
        </p>
        <SkillReel still={Boolean(prefersReducedMotion)} />
        <div className="hero-pass__actions">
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
              smoothScrollTo("projects", Boolean(prefersReducedMotion))
            }
            className="btn-secondary"
          >
            See the work
          </button>
        </div>
      </div>
    </section>
  );
}
