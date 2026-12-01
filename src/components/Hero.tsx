"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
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

  const glowY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 140],
  );
  const gridY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 80],
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 36],
  );
  const fade = useTransform(
    scrollYProgress,
    [0, 0.85],
    prefersReducedMotion ? [1, 1] : [1, 0.35],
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
      className="relative min-h-[100svh] overflow-hidden pt-28 pb-20 sm:pt-32"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          style={{ y: gridY }}
          className="absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_8%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_8%,transparent)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_70%_35%,black_10%,transparent_65%)]"
        />
        <motion.div
          style={{ y: glowY }}
          className="absolute top-[8%] right-[-8%] h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[120px]"
        />
        <motion.div
          style={{ y: glowY }}
          className="absolute bottom-[5%] left-[-10%] h-[22rem] w-[22rem] rounded-full bg-accent/10 blur-[100px]"
        />
        <div className="absolute inset-y-16 right-[6%] hidden w-px bg-gradient-to-b from-transparent via-border to-transparent lg:block" />
      </div>

      <motion.div
        style={{ y: contentY, opacity: fade }}
        className="mx-auto flex min-h-[calc(100svh-8rem)] max-w-6xl flex-col justify-center px-6"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="max-w-3xl"
        >
          <p className="font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
            {portfolio.availability}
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
              className="inline-flex h-12 items-center justify-center gap-2 bg-accent px-5 text-sm font-medium text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              View work
              <ArrowDownRight className="size-4" aria-hidden />
            </button>

            <a
              href={portfolio.resumeUrl}
              download
              className="inline-flex h-12 items-center justify-center gap-2 border border-border bg-elevated/70 px-5 text-sm font-medium text-foreground backdrop-blur-sm transition hover:border-accent/50 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Download className="size-4" aria-hidden />
              Download resume
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-12 items-center justify-center gap-2 px-5 text-sm font-medium text-muted transition hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
