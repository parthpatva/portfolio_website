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
    stiffness: prefersReducedMotion ? 500 : 90,
    damping: prefersReducedMotion ? 50 : 28,
    restDelta: 0.001,
  });

  // Modern exit: soft scale + blur, not the old multi-speed slide stack
  const stageScale = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 1.12],
  );
  const stageBlur = useTransform(
    progress,
    [0, 0.75],
    prefersReducedMotion ? [0, 0] : [0, 18],
  );
  const stageFilter = useTransform(stageBlur, (v) => `blur(${v}px)`);
  const orbA = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -60],
  );
  const orbB = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 40],
  );
  const contentY = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 48],
  );
  const contentScale = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 0.97],
  );
  const contentOpacity = useTransform(
    progress,
    [0, 0.55, 0.9],
    prefersReducedMotion ? [1, 1, 1] : [1, 0.85, 0],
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
          style={{ scale: stageScale, filter: stageFilter }}
          className="absolute inset-[-8%] origin-center opacity-70 [background-image:radial-gradient(circle_at_1px_1px,color-mix(in_oklab,var(--foreground)_14%,transparent)_1px,transparent_0)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_65%_30%,black_15%,transparent_70%)] will-change-transform"
        />
        <motion.div
          style={{ y: orbA, scale: stageScale }}
          className="absolute top-[6%] right-[-6%] h-[30rem] w-[30rem] rounded-full bg-accent/25 blur-[110px] will-change-transform"
        />
        <motion.div
          style={{ y: orbB }}
          className="absolute bottom-[2%] left-[-12%] h-[24rem] w-[24rem] rounded-full bg-accent/10 blur-[100px] will-change-transform"
        />
        <div className="absolute inset-y-16 right-[6%] hidden w-px bg-gradient-to-b from-transparent via-border to-transparent lg:block" />
      </div>

      <motion.div
        style={{
          y: contentY,
          scale: contentScale,
          opacity: contentOpacity,
        }}
        className="mx-auto flex min-h-[calc(100svh-8rem)] max-w-6xl origin-top flex-col justify-center px-6 will-change-transform"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { y: 24, opacity: 0, filter: "blur(8px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.7,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="max-w-3xl"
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
