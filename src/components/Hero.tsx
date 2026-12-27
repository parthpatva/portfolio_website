"use client";

import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { SkillReel } from "@/components/SkillReel";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className={`hero-reel${prefersReducedMotion ? " is-still" : ""}`}
    >
      <div className="hero-reel__canvas" aria-hidden>
        <span className="hero-reel__key" />
        <span className="hero-reel__rim" />
        <span className="hero-reel__grain" />
      </div>

      <div className="site-shell hero-reel__frame">
        <div className="hero-reel__copy">
          <div className="hero-reel__meta">
            <p>{portfolio.role}</p>
            <p>{portfolio.location}</p>
          </div>

          <h1 id="hero-heading" className="hero-reel__title">
            <span>Parth</span>
            <span>Patva</span>
          </h1>

          <div className="hero-reel__intro">
            <p className="hero-reel__line">
              I build the systems financial teams run on.
            </p>
            <div className="hero-reel__aside">
              <p className="hero-reel__lede">{portfolio.headline}</p>
              <div className="hero-reel__actions">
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
          </div>
        </div>

        <SkillReel />
      </div>
    </section>
  );
}
