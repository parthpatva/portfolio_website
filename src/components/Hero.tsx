"use client";

import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { SkillReel } from "@/components/SkillReel";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="hero" aria-labelledby="hero-heading" className="hero-proper">
      <div className="site-shell hero-proper__frame">
        <div className="hero-proper__copy">
          <p className="hero-proper__kicker">
            {portfolio.role} · {portfolio.location}
          </p>
          <h1 id="hero-heading" className="hero-proper__title">
            {portfolio.name}
          </h1>
          <p className="hero-proper__line">
            I build the systems financial teams run on.
          </p>
          <p className="hero-proper__lede">{portfolio.headline}</p>
          <div className="hero-proper__actions">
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

        <SkillReel />
      </div>
    </section>
  );
}
