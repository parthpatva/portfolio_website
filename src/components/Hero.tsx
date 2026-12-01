"use client";

import { useRef, useState } from "react";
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
  const [photoSpin, setPhotoSpin] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const progress = useSpring(scrollYProgress, appleSpring);
  const stageY = useTransform(
    progress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 48],
  );
  const stageOpacity = useTransform(
    progress,
    [0, 0.75],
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
      className="relative min-h-[100svh] overflow-hidden"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(41,151,255,0.18),transparent_55%)]" />
        <motion.div
          className="absolute -left-24 top-24 size-[28rem] rounded-full bg-accent/20 blur-[120px]"
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [0, 50, 0], y: [0, 30, 0] }
          }
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-16 bottom-10 size-[24rem] rounded-full bg-sky-400/10 blur-[110px]"
          animate={
            prefersReducedMotion
              ? undefined
              : { x: [0, -40, 0], y: [0, -25, 0] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 opacity-[0.22] [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_12%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_12%,transparent)_1px,transparent_1px)] [background-size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]" />
      </div>

      <motion.div
        style={{ y: stageY, opacity: stageOpacity }}
        className="site-shell relative grid min-h-[100svh] items-center gap-10 pt-[calc(var(--nav-h)+1.5rem)] pb-16 lg:grid-cols-12 lg:gap-6"
      >
        <motion.div
          variants={fadeUpStagger}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
          className="lg:col-span-7"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-elevated/60 px-3 py-1.5 text-sm text-muted backdrop-blur"
          >
            <span className="size-1.5 rounded-full bg-accent" />
            {portfolio.role}
          </motion.div>

          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="font-display mt-6 text-[clamp(3.4rem,9.5vw,6.4rem)] font-semibold leading-[0.92] tracking-tightest text-foreground"
          >
            {portfolio.name.split(" ")[0]}
            <br />
            <span className="bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent">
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
            className="mt-9 flex flex-wrap items-center gap-3"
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

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap gap-2"
          >
            {["Trade finance", "Banking systems", "AI / ML", "Founding"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-border/80 bg-background/40 px-3 py-1 text-xs font-medium text-muted"
                >
                  {item}
                </span>
              ),
            )}
          </motion.div>
        </motion.div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:ml-auto lg:max-w-none">
            <motion.div
              aria-hidden
              className="absolute -inset-8 rounded-full border border-accent/20"
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              aria-hidden
              className="absolute -inset-3 rounded-full border border-dashed border-accent/30"
              animate={prefersReducedMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
            />
            <motion.button
              type="button"
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }
              }
              animate={{ opacity: 1, scale: 1, rotate: photoSpin }}
              transition={{ duration: 0.9, ease: [0.32, 0.72, 0, 1] }}
              onClick={() => {
                if (!prefersReducedMotion) setPhotoSpin((v) => v + 360);
                window.dispatchEvent(new Event("vibe:photo"));
              }}
              className="absolute inset-[8%] overflow-hidden rounded-[2rem] border border-border bg-elevated shadow-[0_40px_100px_rgba(0,0,0,0.35)]"
              aria-label={`${portfolio.name} portrait — click for a surprise`}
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
            </motion.button>

          </div>
        </div>
      </motion.div>
    </section>
  );
}
