"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { getScrollY, smoothScrollTo } from "@/components/SmoothScroll";
import { SkillReel } from "@/components/SkillReel";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || prefersReducedMotion) return;

    let frame = 0;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;

    const onPointer = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      tx = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      ty = ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };

    const tick = () => {
      px += (tx - px) * 0.08;
      py += (ty - py) * 0.08;
      const scroll = Math.min(
        1,
        Math.max(0, getScrollY() / Math.max(hero.offsetHeight, 1)),
      );
      hero.style.setProperty("--px", px.toFixed(3));
      hero.style.setProperty("--py", py.toFixed(3));
      hero.style.setProperty("--sy", scroll.toFixed(3));
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onPointer);
      cancelAnimationFrame(frame);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-labelledby="hero-heading"
      className={`hero-reel${prefersReducedMotion ? " is-still" : ""}`}
    >
      <div className="hero-reel__canvas" aria-hidden>
        <span className="hero-reel__key" />
        <span className="hero-reel__rim" />
        <span className="hero-reel__grain" />
      </div>

      <div className="site-shell hero-reel__frame hero-reel__frame--orbit">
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
