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
    prefersReducedMotion ? [0, 0] : [0, 48],
  );
  const photoScale = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [1, 1] : [1, 1.04],
  );
  const copyY = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 28],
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
      className="relative overflow-hidden pt-[calc(var(--nav-h)+1.5rem)]"
    >
      <div className="site-shell grid min-h-[calc(100svh-var(--nav-h)-1.5rem)] items-center gap-10 pb-16 lg:grid-cols-12 lg:gap-12 lg:pb-20">
        <motion.div
          style={{ y: copyY }}
          className="relative z-10 flex flex-col justify-center lg:col-span-6"
        >
          <motion.div
            variants={fadeUpStagger}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="show"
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
              className="font-display mt-5 text-[clamp(2.75rem,8vw,5.5rem)] font-semibold leading-[0.95] tracking-tightest text-foreground"
            >
              {portfolio.siteName}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-3 text-lg font-medium text-muted"
            >
              {portfolio.name}
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-md text-lg leading-relaxed text-muted sm:text-xl"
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
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border bg-elevated px-6 text-sm font-semibold text-foreground hover:border-accent/40 hover:text-accent"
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
              {portfolio.focusLine} · {portfolio.location}
            </motion.p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={scaleIn}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
          className="relative lg:col-span-6"
        >
          <motion.div
            style={{ y: photoY, scale: photoScale }}
            className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] bg-elevated lg:ml-auto lg:max-w-none lg:aspect-[5/6]"
          >
            <Image
              src="/profile.jpg"
              alt={portfolio.name}
              fill
              priority
              unoptimized
              className="object-cover object-[center_18%]"
              sizes="(max-width: 1024px) 90vw, 42vw"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
