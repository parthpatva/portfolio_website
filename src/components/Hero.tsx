"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Copy, Download, Sparkles } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { useToast } from "@/components/Toast";

export function Hero() {
  const { toast } = useToast();
  const prefersReducedMotion = useReducedMotion();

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
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-28 pb-24 sm:pt-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div
          className="absolute inset-0 opacity-70 [background-image:linear-gradient(to_right,rgba(39,39,42,0.55)_1px,transparent_1px),linear-gradient(to_bottom,rgba(39,39,42,0.55)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
        />
        <div className="absolute top-1/4 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/20 blur-[100px]" />
        <div className="absolute right-[12%] bottom-10 h-56 w-56 rounded-full bg-accent/10 blur-[90px]" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0.01, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated/80 px-3 py-1.5 text-sm text-muted backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            <Sparkles className="size-3.5 text-accent" aria-hidden />
            <span>{portfolio.availability}</span>
          </div>

          <p className="mt-8 font-mono text-sm tracking-wide text-accent">
            {portfolio.role}
          </p>

          <h1
            id="hero-heading"
            className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            {portfolio.name}
          </h1>

          <p className="mt-5 max-w-2xl text-xl leading-relaxed text-foreground/90 sm:text-2xl">
            {portfolio.headline}
          </p>

          <div className="mt-6 max-w-2xl space-y-3 text-base leading-relaxed text-muted sm:text-lg">
            <p>{portfolio.bio[0]}</p>
            <p>{portfolio.bio[1]}</p>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-medium text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              View Projects
              <ArrowDownRight className="size-4" aria-hidden />
            </button>

            <a
              href={portfolio.resumeUrl}
              download
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-elevated px-5 text-sm font-medium text-foreground transition hover:border-accent/40 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Download className="size-4" aria-hidden />
              Download Resume
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border px-5 text-sm font-medium text-muted transition hover:border-accent/40 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Copy className="size-4" aria-hidden />
              Copy email
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
