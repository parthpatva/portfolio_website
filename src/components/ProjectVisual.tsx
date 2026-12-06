"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";

export function ProjectVisual({
  projectId,
  title,
  className = "",
  variant = "card",
}: {
  projectId: string;
  title: string;
  className?: string;
  variant?: "card" | "sheet";
}) {
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { margin: "120px 0px", amount: 0.15 });
  const [ready, setReady] = useState(false);
  const showCaption = variant === "card";
  // Pause looping visuals when off-screen — big win for scroll smoothness
  const reduced = Boolean(prefersReducedMotion) || !inView;

  useEffect(() => {
    if (!inView || ready) return;
    const id = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(id);
  }, [inView, ready]);

  return (
    <div
      ref={rootRef}
      className={`relative isolate overflow-hidden bg-[#16141f] ${className}`}
      aria-hidden
    >
      {!ready ? (
        <div className="absolute inset-0 skeleton opacity-40" />
      ) : (
        <Scene
          id={projectId}
          reduced={reduced}
          // Always use the card scene — the old "sheet" compact layout
          // clipped badly inside the details panel.
          compact={false}
        />
      )}
      {showCaption ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-5 pb-5 pt-14">
          <p className="text-[11px] font-medium tracking-[0.16em] text-white/50 uppercase">
            {labelFor(projectId)}
          </p>
          <p className="mt-1 truncate text-sm font-semibold text-white">
            {title}
          </p>
        </div>
      ) : null}
    </div>
  );
}

function labelFor(id: string) {
  switch (id) {
    case "trade-finance":
      return "Trade · Back office";
    case "retail360":
      return "Retail · Mobile";
    case "banking-onboarding":
      return "Onboarding · Ops";
    case "onethrive":
      return "Engagement platform";
    case "geo-analytics":
      return "Geospatial analytics";
    case "mpt-optimizer":
      return "Portfolio optimization";
    case "ai-glasses":
      return "Computer vision";
    default:
      return "Project";
  }
}

function Scene({
  id,
  reduced,
  compact,
}: {
  id: string;
  reduced: boolean;
  compact: boolean;
}) {
  switch (id) {
    case "trade-finance":
      return <TradeFinanceScene reduced={reduced} compact={compact} />;
    case "retail360":
      return <RetailScene reduced={reduced} />;
    case "banking-onboarding":
      return <OnboardingScene reduced={reduced} />;
    case "onethrive":
      return <OneThriveScene reduced={reduced} />;
    case "geo-analytics":
      return <GeoScene reduced={reduced} />;
    case "mpt-optimizer":
      return <MptScene reduced={reduced} />;
    case "ai-glasses":
      return <VisionScene reduced={reduced} />;
    default:
      return <TradeFinanceScene reduced={reduced} compact={compact} />;
  }
}

function Backdrop({ from, to }: { from: string; to: string }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        background: `radial-gradient(ellipse 65% 55% at 18% 20%, ${from}, transparent 58%), radial-gradient(ellipse 55% 45% at 88% 78%, ${to}, transparent 52%), linear-gradient(165deg,#16141f 0%,#1a1625 100%)`,
      }}
    />
  );
}

function TradeFinanceScene({
  reduced,
  compact,
}: {
  reduced: boolean;
  compact: boolean;
}) {
  const steps = [
    { label: "Intake", meta: "Request captured", short: "Intake" },
    { label: "Review", meta: "Checks in progress", short: "Review" },
    { label: "Approval", meta: "Decision recorded", short: "Approve" },
    { label: "Processing", meta: "Work in flight", short: "Process" },
    { label: "Complete", meta: "Case closed", short: "Done" },
  ];
  const [active, setActive] = useState(reduced ? 2 : 0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % steps.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, [reduced, steps.length]);

  const current = steps[active] ?? steps[0];
  const progress = (active + 1) / steps.length;

  if (compact) {
    return (
      <TradeFinanceSheet
        steps={steps}
        active={active}
        current={current}
        progress={progress}
        reduced={reduced}
      />
    );
  }

  return (
    <>
      <Backdrop from="#7c3aed44" to="#c4b5fd33" />
      <div className="absolute inset-0 opacity-[0.16] [background-image:linear-gradient(to_right,rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:28px_28px]" />
      <div className="absolute inset-0 flex flex-col justify-center gap-5 px-5 py-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] font-medium tracking-[0.18em] text-violet-200/75 uppercase">
            Workflow stages
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[10px] font-medium text-white/60">
            <span className="size-1.5 rounded-full bg-violet-300" />
            Illustrative
          </span>
        </div>
        <div className="relative h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-violet-400 to-violet-600"
            animate={{ width: `${progress * 100}%` }}
            transition={{ type: "spring", stiffness: 140, damping: 26 }}
          />
        </div>
        <div className="grid grid-cols-5 gap-2">
          {steps.map((step, i) => {
            const state: StepState =
              i < active ? "done" : i === active ? "active" : "idle";
            return (
              <motion.div
                key={step.label}
                className={`rounded-2xl border px-2 py-3 text-center ${
                  state === "active"
                    ? "border-violet-300/40 bg-violet-400/12"
                    : "border-white/10 bg-white/[0.04]"
                }`}
                animate={{ opacity: state === "idle" ? 0.45 : 1 }}
                transition={{ duration: 0.35 }}
              >
                <span
                  className={`mx-auto flex size-7 items-center justify-center rounded-full text-[11px] font-semibold ${
                    state === "done"
                      ? "bg-violet-400 text-slate-950"
                      : state === "active"
                        ? "border border-violet-300/60 bg-violet-400/20 text-violet-50"
                        : "border border-white/15 text-white/55"
                  }`}
                >
                  {state === "done" ? "✓" : i + 1}
                </span>
                <p className="mt-2 text-[11px] font-semibold text-white">
                  {step.short}
                </p>
                <p className="text-[9px] text-white/40">{step.meta}</p>
              </motion.div>
            );
          })}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Rules", value: "Policy checks" },
            { label: "Messaging", value: "Event-driven" },
            { label: "Audit", value: "Traceable" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/10 bg-black/25 px-3 py-2.5"
            >
              <p className="text-[10px] tracking-wide text-white/45 uppercase">
                {item.label}
              </p>
              <p className="text-xs font-medium text-white/85">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

type StepState = "done" | "active" | "idle";

function TradeFinanceSheet({
  steps,
  active,
  current,
  progress,
  reduced,
}: {
  steps: { label: string; meta: string; short: string }[];
  active: number;
  current: { label: string; meta: string; short: string };
  progress: number;
  reduced: boolean;
}) {
  return (
    <>
      <div className="absolute inset-0 bg-[#05080f]" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 120% 70% at 0% 0%, rgba(56,189,248,0.28), transparent 52%), radial-gradient(ellipse 80% 55% at 100% 100%, rgba(37,99,235,0.22), transparent 48%)",
        }}
      />
      <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:40px_40px]" />

      <div className="absolute inset-0 flex flex-col p-5 pr-12 sm:p-6 sm:pr-14 md:p-8 md:pr-14">
        <div className="flex shrink-0 items-center justify-between gap-3">
          <p className="text-[11px] font-medium tracking-[0.2em] text-white/40 uppercase">
            Workflow stages
          </p>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/50">
            <span className="size-1.5 rounded-full bg-violet-300" />
            Illustrative flow
          </span>
        </div>

        <div className="mt-8 flex min-h-0 flex-1 flex-col md:mt-10">
          <div className="shrink-0">
            <p className="text-[12px] tracking-[0.14em] text-violet-200/55 uppercase">
              Current stage
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={current.label}
                initial={reduced ? false : { opacity: 0, y: 12, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={
                  reduced
                    ? undefined
                    : { opacity: 0, y: -10, filter: "blur(4px)" }
                }
                transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
                className="mt-3"
              >
                <p className="font-display text-[clamp(2.1rem,4.6vw,3.4rem)] leading-[1.05] font-semibold tracking-tight text-white">
                  {current.label}
                </p>
                <p className="mt-3 max-w-[16rem] text-[15px] leading-relaxed text-white/50">
                  {current.meta} · illustrative ops flow
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8">
              <div className="mb-2 flex items-center justify-between text-[12px] text-white/40">
                <span>
                  Step{" "}
                  <span className="font-semibold text-white/75">
                    {String(active + 1).padStart(2, "0")}
                  </span>{" "}
                  of {String(steps.length).padStart(2, "0")}
                </span>
                <span className="font-medium text-white/55">
                  {Math.round(progress * 100)}%
                </span>
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-violet-300 to-violet-600"
                  animate={{ width: `${progress * 100}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 28 }}
                />
              </div>
            </div>
          </div>

          <div className="mt-auto pt-10">
            <div className="relative px-1">
              <div className="absolute top-[18px] right-[8%] left-[8%] h-px bg-white/10" />
              <motion.div
                className="absolute top-[18px] left-[8%] h-px origin-left bg-gradient-to-r from-violet-300 to-violet-600"
                animate={{
                  width: `${(active / Math.max(steps.length - 1, 1)) * 84}%`,
                }}
                transition={{ type: "spring", stiffness: 110, damping: 26 }}
              />
              <div className="relative z-[1] grid grid-cols-5">
                {steps.map((step, i) => {
                  const state: StepState =
                    i < active ? "done" : i === active ? "active" : "idle";
                  return (
                    <div
                      key={step.short}
                      className="flex flex-col items-center"
                    >
                      <motion.span
                        className={`flex size-9 items-center justify-center rounded-full text-[12px] font-semibold ${
                          state === "done"
                            ? "bg-violet-400 text-slate-950"
                            : state === "active"
                              ? "bg-white text-slate-950"
                              : "border border-white/15 bg-[#16141f] text-white/40"
                        }`}
                        animate={
                          state === "active" && !reduced
                            ? {
                                boxShadow: [
                                  "0 0 0 0 rgba(56,189,248,0.0)",
                                  "0 0 0 8px rgba(56,189,248,0.18)",
                                  "0 0 0 0 rgba(56,189,248,0.0)",
                                ],
                              }
                            : { boxShadow: "0 0 0 0 rgba(56,189,248,0)" }
                        }
                        transition={{
                          duration: 2,
                          repeat: state === "active" && !reduced ? Infinity : 0,
                        }}
                      >
                        {state === "done" ? "✓" : i + 1}
                      </motion.span>
                      <p
                        className={`mt-3 text-[11px] font-medium ${
                          state === "active" ? "text-white" : "text-white/35"
                        }`}
                      >
                        {step.short}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 hidden border-t border-white/10 pt-5 md:block">
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-white/45">
                <span>Approvals</span>
                <span className="text-white/20">·</span>
                <span>Rule engine</span>
                <span className="text-white/20">·</span>
                <span>Audit trail</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function RetailScene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <Backdrop from="#6366f144" to="#a5b4fc33" />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative h-[72%] w-[38%] rounded-[1.5rem] border border-white/15 bg-[#0b1524] p-1.5 shadow-2xl"
          animate={reduced ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="h-full rounded-[1.15rem] bg-gradient-to-b from-[#12233a] to-[#0a121c] p-3">
            <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-white/20" />
            <p className="text-[10px] text-white/45">Accounts</p>
            <p className="mt-1 text-sm font-semibold text-white">
              Savings · Current
            </p>
            <div className="mt-4 space-y-1.5">
              {["Transfers", "Cards", "Invest"].map((item) => (
                <div
                  key={item}
                  className="rounded-lg bg-white/[0.06] px-2.5 py-2 text-[10px] text-white/75"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}

function OnboardingScene({ reduced }: { reduced: boolean }) {
  const steps = [
    { label: "Identity", done: true },
    { label: "Documents", done: true },
    { label: "Review", active: true },
    { label: "Decision", done: false },
  ];

  return (
    <>
      <Backdrop from="#1e40af4d" to="#93c5fd22" />
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <div className="w-full max-w-xs space-y-2.5">
          {steps.map((step, i) => (
            <motion.div
              key={step.label}
              className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 ${
                step.active
                  ? "border-violet-300/50 bg-violet-400/10"
                  : "border-white/10 bg-white/[0.04]"
              }`}
              animate={
                reduced || !step.active
                  ? undefined
                  : { opacity: [0.75, 1, 0.75] }
              }
              transition={{ duration: 2.4, repeat: Infinity }}
            >
              <span
                className={`flex size-6 items-center justify-center rounded-full text-[10px] font-semibold ${
                  step.done
                    ? "bg-violet-400 text-slate-950"
                    : step.active
                      ? "border border-violet-300/70 text-violet-100"
                      : "border border-white/20 text-white/50"
                }`}
              >
                {step.done ? "✓" : i + 1}
              </span>
              <span className="text-xs font-medium text-white/85">
                {step.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}

function OneThriveScene({ reduced }: { reduced: boolean }) {
  const nodes = [
    { x: "22%", y: "32%" },
    { x: "58%", y: "24%" },
    { x: "74%", y: "52%" },
    { x: "42%", y: "66%" },
  ];

  return (
    <>
      <Backdrop from="#2563eb4d" to="#60a5fa22" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M22 32 L58 24 L74 52 L42 66 Z"
          fill="none"
          stroke="rgba(147,197,253,0.28)"
          strokeWidth="0.35"
        />
      </svg>
      {nodes.map((node, i) => (
        <motion.span
          key={i}
          className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-300"
          style={{ left: node.x, top: node.y }}
          animate={
            reduced ? undefined : { scale: [1, 1.25, 1], opacity: [0.55, 1, 0.55] }
          }
          transition={{ duration: 2.8, delay: i * 0.3, repeat: Infinity }}
        />
      ))}
      <div className="absolute left-1/2 top-1/2 w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3 backdrop-blur-sm">
        <p className="text-[10px] text-white/45">Team pulse</p>
        <p className="mt-0.5 text-sm font-semibold text-white">
          Engagement overview
        </p>
      </div>
    </>
  );
}

function GeoScene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <Backdrop from="#db277744" to="#fda4af33" />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative size-40 rounded-full border border-violet-300/25"
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute inset-5 rounded-full border border-dashed border-violet-200/20" />
          <div className="absolute inset-[30%] rounded-full bg-violet-400/10" />
          {[30, 110, 200, 290].map((deg) => (
            <span
              key={deg}
              className="absolute left-1/2 top-1/2 size-1.5 rounded-full bg-violet-300"
              style={{
                transform: `rotate(${deg}deg) translate(4.6rem)`,
              }}
            />
          ))}
        </motion.div>
      </div>
    </>
  );
}

function MptScene({ reduced }: { reduced: boolean }) {
  const bars = [32, 48, 38, 64, 52, 72, 58];
  return (
    <>
      <Backdrop from="#8b5cf644" to="#fdba7433" />
      <div className="absolute inset-x-[12%] bottom-[24%] top-[28%] flex items-end gap-2">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-md bg-gradient-to-t from-violet-800/35 to-violet-300/75"
            initial={false}
            animate={
              reduced
                ? { height: `${h}%` }
                : { height: [`${h * 0.82}%`, `${h}%`, `${h * 0.9}%`] }
            }
            transition={{ duration: 3.4, delay: i * 0.1, repeat: Infinity }}
          />
        ))}
      </div>
      <svg
        className="absolute inset-x-[10%] top-[24%] h-[40%] w-[80%]"
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
      >
        <path
          d="M0 28 C 20 26, 30 16, 48 18 S 78 8, 100 11"
          fill="none"
          stroke="rgba(186,230,253,0.75)"
          strokeWidth="1.1"
        />
      </svg>
    </>
  );
}

function VisionScene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <Backdrop from="#4338ca4d" to="#818cf822" />
      <div className="absolute inset-[14%] rounded-2xl border border-white/12 bg-black/20">
        <div className="absolute left-3 top-3 size-3.5 border-l border-t border-violet-200/60" />
        <div className="absolute right-3 top-3 size-3.5 border-r border-t border-violet-200/60" />
        <div className="absolute bottom-3 left-3 size-3.5 border-b border-l border-violet-200/60" />
        <div className="absolute right-3 bottom-3 size-3.5 border-b border-r border-violet-200/60" />

        <motion.div
          className="absolute left-[16%] top-[26%] h-14 w-[5.5rem] rounded-md border border-violet-300/70"
          animate={reduced ? undefined : { x: [0, 12, 0], y: [0, 6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="absolute -top-4 left-0 rounded bg-violet-300 px-1.5 py-0.5 text-[9px] font-semibold text-slate-950">
            person
          </span>
        </motion.div>

        <motion.div
          className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-violet-200/80 to-transparent"
          animate={reduced ? undefined : { y: [8, 140, 8] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "linear" }}
        />
      </div>
    </>
  );
}
