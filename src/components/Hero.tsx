"use client";

import { useRef } from "react";
import Image from "next/image";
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
import { MagneticButton } from "@/components/MagneticButton";
import { appleSpring, fadeUp, fadeUpStagger } from "@/lib/motion";

export function Hero() {
  const { toast } = useToast();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const progress = useSpring(scrollYProgress, appleSpring);
  const stageY = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 36],
  );
  const stageOpacity = useTransform(
    progress,
    [0, 0.8],
    prefersReducedMotion ? [1, 1] : [1, 0.4],
  );
  const stageScale = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 0.98],
  );
  // Portrait parallax: the frame lags the scroll slightly while the
  // photo itself slowly zooms out and drifts — depth, not decoration.
  const frameY = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 72],
  );
  const frameScale = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 0.96],
  );
  const photoScale = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [1.05, 1.05] : [1.18, 1.03],
  );
  const photoY = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-28, 28],
  );
  const glowScale = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 1.25],
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      toast("Email copied");
    } catch {
      toast("Could not copy email");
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
      className="relative min-h-[100svh] overflow-hidden"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          style={{ scale: glowScale }}
          className="absolute inset-0 origin-top bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--accent)_11%,transparent),transparent_60%)]"
        />
      </div>

      <motion.div
        style={{ y: stageY, opacity: stageOpacity, scale: stageScale }}
        className="site-shell relative grid min-h-[100svh] items-center gap-12 pt-[calc(var(--nav-h)+2rem)] pb-20 lg:grid-cols-12 lg:gap-8"
      >
        <motion.div
          variants={fadeUpStagger}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
          className="lg:col-span-7"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-medium tracking-wide text-accent"
          >
            {portfolio.role}
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="font-display mt-5 text-[clamp(3.2rem,8.5vw,5.8rem)] font-semibold leading-[0.94] tracking-tightest text-foreground"
          >
            {portfolio.name.split(" ")[0]}
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(92deg, var(--accent) 10%, var(--accent-2) 90%)",
              }}
            >
              {portfolio.name.split(" ").slice(1).join(" ")}
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            {portfolio.headline}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              onClick={scrollToProjects}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background"
            >
              View work
              <ArrowDownRight className="size-4" aria-hidden />
            </MagneticButton>
            <MagneticButton
              href={portfolio.resumeUrl}
              download
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-elevated/80 px-6 text-sm font-semibold text-foreground hover:border-foreground/25"
            >
              <Download className="size-4" aria-hidden />
              Resume
            </MagneticButton>
            <MagneticButton
              onClick={copyEmail}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-4 text-sm font-medium text-muted hover:text-foreground"
            >
              <Copy className="size-4" aria-hidden />
              Email
            </MagneticButton>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-10 text-sm text-muted"
          >
            {portfolio.focusLine}
          </motion.p>
        </motion.div>

        <div className="relative lg:col-span-5">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.32, 0.72, 0, 1] }}
            className="relative mx-auto w-full max-w-md lg:ml-auto lg:max-w-none"
          >
            <motion.div
              style={{ y: frameY, scale: frameScale }}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-border bg-elevated shadow-[0_28px_80px_rgba(0,0,0,0.28)] will-change-transform"
            >
              <motion.div
                style={{ scale: photoScale, y: photoY }}
                className="absolute inset-0 will-change-transform"
              >
                <Image
                  src="/profile.jpg"
                  alt={portfolio.name}
                  fill
                  priority
                  unoptimized
                  className="object-cover object-[center_18%]"
                  sizes="(max-width: 1024px) 70vw, 28vw"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
