"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, Copy, Download } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { useToast } from "@/components/Toast";

export function Hero() {
  const { toast } = useToast();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: prefersReducedMotion ? 400 : 120,
    damping: prefersReducedMotion ? 40 : 28,
    mass: 0.8,
    restDelta: 0.001,
  });

  const contentY = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 36],
  );
  const contentOpacity = useTransform(
    progress,
    [0, 0.7, 1],
    prefersReducedMotion ? [1, 1, 1] : [1, 0.92, 0.4],
  );
  const gridOpacity = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0.55, 0.55] : [0.55, 0.15],
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      toast("Email copied to clipboard");
    } catch {
      toast("Could not copy email — please copy manually");
    }
  };

  const scrollToProjects = () => {
    document
      .getElementById("projects")
      ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-[calc(var(--nav-h)+2rem)] pb-20"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          style={{ opacity: gridOpacity }}
          className="absolute inset-0 [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--border)_70%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--border)_70%,transparent)_1px,transparent_1px)] [background-size:4rem_4rem] [mask-image:linear-gradient(180deg,black_0%,black_55%,transparent_100%)]"
        />
        <div className="absolute inset-x-0 top-0 h-px bg-border/60" />
      </div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="site-shell will-change-transform"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="grid max-w-3xl gap-0"
        >
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
            {portfolio.focusLine}
          </p>

          <p className="mt-8 font-mono text-sm tracking-wide text-accent">
            {portfolio.role}
          </p>

          <h1
            id="hero-heading"
            className="font-display mt-3 text-5xl font-semibold tracking-tightest text-foreground sm:text-6xl lg:text-7xl lg:leading-[0.98]"
          >
            {portfolio.name}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            {portfolio.headline}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex h-12 items-center justify-center gap-2 bg-accent px-5 text-sm font-medium text-white hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              View work
              <ArrowDownRight className="size-4" aria-hidden />
            </button>

            <a
              href={portfolio.resumeUrl}
              download
              className="inline-flex h-12 items-center justify-center gap-2 border border-border bg-elevated/70 px-5 text-sm font-medium text-foreground backdrop-blur-sm hover:border-accent/50 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Download className="size-4" aria-hidden />
              Download resume
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-12 items-center justify-center gap-2 px-5 text-sm font-medium text-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Copy className="size-4" aria-hidden />
              Copy email
            </button>
          </div>

          <p className="mt-10 font-mono text-xs tracking-wide text-muted">
            {portfolio.location}
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
