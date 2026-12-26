"use client";

import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { SkillReel } from "@/components/SkillReel";

const lanes = [-28, -16, -7, 0, 7, 16, 28];

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [first, ...rest] = portfolio.name.split(" ");

  return (
    <section id="hero" aria-labelledby="hero-heading" className="hero-depth">
      <div className="hero-depth__stage" aria-hidden>
        <div className="hero-depth__sky" />
        <div className="hero-depth__glow" />
        <div className="hero-depth__horizon" />
        <div className="hero-depth__ground">
          <div className="hero-depth__plane">
            {lanes.map((angle) => (
              <span
                key={angle}
                className="hero-depth__lane"
                style={{ transform: `translateX(-50%) rotate(${angle}deg)` }}
              />
            ))}
            <span className="hero-depth__cross hero-depth__cross--far" />
            <span className="hero-depth__cross hero-depth__cross--mid" />
            <span className="hero-depth__cross hero-depth__cross--near" />
          </div>
        </div>
      </div>
      <div className="hero-depth__veil" aria-hidden />

      <div className="hero-depth__frame">
        <p className="hero-depth__kicker">
          {portfolio.role} · {portfolio.location}
        </p>
        <h1 id="hero-heading" className="hero-depth__title">
          <span>{first}</span>
          <span>{rest.join(" ")}</span>
        </h1>
        <p className="hero-depth__line">
          I build the systems financial teams run on.
        </p>
        <SkillReel still={Boolean(prefersReducedMotion)} />
        <div className="hero-depth__actions">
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
