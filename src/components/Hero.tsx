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
import {
  appleEase,
  appleSpring,
  fadeUp,
  fadeUpStagger,
  scaleIn,
} from "@/lib/motion";

const marqueeItems = [
  "Trade Finance",
  "Spring Boot",
  "Angular",
  "Flutter",
  "Kafka",
  "AI / ML",
  "FinTech",
  "Systems Design",
];

export function Hero() {
  const { toast } = useToast();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const progress = useSpring(scrollYProgress, appleSpring);

  const imageScale = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 1.12],
  );
  const imageY = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 80],
  );
  const contentY = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 60],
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

  const loop = [...marqueeItems, ...marqueeItems];

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[100svh] overflow-hidden"
    >
      <motion.div
        style={{ scale: imageScale, y: imageY }}
        className="absolute inset-0 origin-center will-change-transform"
      >
        <Image
          src="/profile.jpg"
          alt=""
          fill
          priority
          unoptimized
          className="object-cover object-[center_20%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/78 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,transparent_0%,rgba(0,0,0,0.55)_70%)]" />
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex min-h-[100svh] flex-col justify-end pb-10 pt-[calc(var(--nav-h)+3rem)] sm:pb-14"
      >
        <div className="site-shell">
          <motion.div
            variants={fadeUpStagger}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="show"
            className="max-w-3xl"
          >
            <motion.p
              variants={fadeUp}
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/70"
            >
              {portfolio.focusLine}
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-6 font-mono text-sm tracking-wide text-accent"
            >
              {portfolio.role}
            </motion.p>

            <motion.h1
              id="hero-heading"
              variants={fadeUp}
              className="font-display mt-3 text-[clamp(3rem,10vw,6.5rem)] font-semibold leading-[0.92] tracking-tightest text-white"
            >
              {portfolio.name}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl"
            >
              {portfolio.headline}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <MagneticButton
                onClick={scrollToProjects}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)] hover:brightness-110"
              >
                View work
                <ArrowDownRight className="size-4" aria-hidden />
              </MagneticButton>

              <MagneticButton
                href={portfolio.resumeUrl}
                download
                className="glass-panel inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-white hover:border-white/30"
              >
                <Download className="size-4" aria-hidden />
                Download resume
              </MagneticButton>

              <MagneticButton
                onClick={copyEmail}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium text-white/70 hover:text-white"
              >
                <Copy className="size-4" aria-hidden />
                Copy email
              </MagneticButton>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-8 font-mono text-xs tracking-wide text-white/55"
            >
              {portfolio.location}
            </motion.p>
          </motion.div>
        </div>

        <motion.div
          variants={scaleIn}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
          className="mt-12 border-t border-white/10 pt-5"
        >
          <div className="overflow-hidden">
            <div className="marquee-track flex w-max gap-10 whitespace-nowrap px-4">
              {loop.map((item, i) => (
                <span
                  key={`${item}-${i}`}
                  className="font-display text-sm font-medium tracking-wide text-white/40"
                >
                  {item}
                  <span className="ml-10 text-accent/70">◆</span>
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8, ease: appleEase }}
        className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 md:block"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/25 p-1.5">
          <motion.span
            className="size-1.5 rounded-full bg-white"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, 14, 0], opacity: [1, 0.35, 1] }
            }
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
