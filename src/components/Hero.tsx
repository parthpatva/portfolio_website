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
import { appleSpring, fadeUp, fadeUpStagger, scaleIn } from "@/lib/motion";

export function Hero() {
  const { toast } = useToast();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const progress = useSpring(scrollYProgress, appleSpring);

  const photoY = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 40],
  );
  const copyY = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 24],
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
      className="relative overflow-hidden pt-[calc(var(--nav-h)+1rem)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <motion.div
          className="absolute left-[-10%] top-[18%] h-72 w-72 rounded-full bg-accent/20 blur-[100px]"
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [0, 40, 0], opacity: [0.35, 0.55, 0.35] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-5%] top-[30%] h-80 w-80 rounded-full bg-accent/10 blur-[110px]"
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -30, 0], opacity: [0.25, 0.45, 0.25] }
          }
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="site-shell grid min-h-[calc(100svh-var(--nav-h)-1rem)] items-center gap-12 pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-20">
        <motion.div
          style={{ y: copyY }}
          className="relative z-10 lg:col-span-7"
        >
          <motion.div
            variants={fadeUpStagger}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="show"
            className="max-w-2xl"
          >
            <motion.p
              variants={fadeUp}
              className="text-sm font-medium text-accent"
            >
              {portfolio.role}
            </motion.p>

            <motion.h1
              id="hero-heading"
              variants={fadeUp}
              className="font-display mt-4 text-[clamp(3.25rem,9vw,6rem)] font-semibold leading-[0.94] tracking-tightest text-foreground"
            >
              {portfolio.name}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-xl leading-relaxed text-muted sm:text-2xl"
            >
              {portfolio.headline}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center gap-3"
            >
              <MagneticButton
                onClick={scrollToProjects}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white hover:brightness-110"
              >
                View work
                <ArrowDownRight className="size-4" aria-hidden />
              </MagneticButton>

              <MagneticButton
                href={portfolio.resumeUrl}
                download
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-elevated/80 px-6 text-sm font-semibold text-foreground hover:border-accent/40 hover:text-accent"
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
              className="mt-8 text-sm text-muted"
            >
              {portfolio.focusLine}
              <span className="mx-2 text-border">·</span>
              {portfolio.location}
            </motion.p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={scaleIn}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
          className="relative lg:col-span-5"
        >
          <div className="relative mx-auto w-full max-w-[26rem] lg:ml-auto lg:max-w-none">
            <motion.div
              aria-hidden
              className="absolute -inset-6 rounded-[2.5rem] bg-accent/15 blur-2xl"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0.35, 0.6, 0.35], scale: [0.98, 1.03, 0.98] }
              }
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div style={{ y: photoY }} className="will-change-transform">
              <motion.div
                animate={
                  prefersReducedMotion ? undefined : { y: [0, -8, 0] }
                }
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border/70 bg-elevated shadow-[0_30px_80px_rgba(0,0,0,0.28)]"
              >
                <Image
                  src="/profile.jpg"
                  alt={portfolio.name}
                  fill
                  priority
                  unoptimized
                  className="object-cover object-[center_18%]"
                  sizes="(max-width: 1024px) 80vw, 28vw"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/5" />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="rounded-2xl border border-white/15 bg-black/35 px-4 py-3 backdrop-blur-md">
                    <p className="text-xs font-medium text-white/70">
                      Building at Veefin
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      Trade finance systems
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
