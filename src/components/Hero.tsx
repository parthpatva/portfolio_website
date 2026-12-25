"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { HeroSkillOrbit } from "@/components/HeroSkillOrbit";

const socialLinks = portfolio.socials.filter((s) => s.icon !== "email");

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const first = portfolio.name.split(" ")[0] ?? portfolio.name;
  const last = portfolio.name.split(" ").slice(1).join(" ");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${portfolio.email}`;
    }
  };

  return (
    <section id="hero" aria-labelledby="hero-heading" className="hero-panel hero-disc">
      <div className="hero-panel__utility">
        <div className="hero-panel__contact">
          <a href={`mailto:${portfolio.email}`} className="hero-panel__email">
            {portfolio.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="pill-chip"
            aria-label={copied ? "Email copied" : "Copy email address"}
          >
            {copied ? <Check className="size-3.5" aria-hidden /> : null}
            {copied ? "Copied" : "Copy"}
          </button>
          <a
            href={portfolio.resumeUrl}
            className="pill-chip"
            target="_blank"
            rel="noopener noreferrer"
          >
            CV
          </a>
        </div>
        <ul className="hero-panel__socials" aria-label="Elsewhere">
          {socialLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <motion.div
        className="hero-disc__body"
        variants={fadeUpStagger}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="show"
      >
        <motion.div variants={fadeUp} className="hero-disc__stage">
          <div className="hero-disc__rail">
            <p className="hero-disc__kicker">Software engineer</p>
            <p className="hero-disc__name">
              <span>{first}</span>
              {last ? <span>{last}</span> : null}
            </p>
          </div>

          <HeroSkillOrbit />

          <div className="hero-disc__rail hero-disc__rail--meta">
            <p className="hero-disc__role">{portfolio.role}</p>
            <p className="hero-disc__loc">{portfolio.location}</p>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} className="hero-disc__copy">
          <h1 id="hero-heading" className="hero-panel__title">
            <span className="sr-only">{portfolio.name}, </span>
            I build the systems financial teams run on.
          </h1>
          <p className="hero-panel__lede">
            Trade-finance platforms, Spring Boot services, and applied AI —
            shipped at Veefin.
          </p>
          <div className="hero-panel__actions">
            <button
              type="button"
              onClick={() =>
                smoothScrollTo("contact", Boolean(prefersReducedMotion))
              }
              className="btn-primary"
            >
              Let’s talk this week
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
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
