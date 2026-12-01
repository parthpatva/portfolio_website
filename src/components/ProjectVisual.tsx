"use client";

import { motion, useReducedMotion } from "framer-motion";

export function ProjectVisual({
  projectId,
  title,
  className = "",
}: {
  projectId: string;
  title: string;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={`relative isolate overflow-hidden bg-[#06080f] ${className}`}
      aria-hidden
    >
      <Scene id={projectId} reduced={Boolean(prefersReducedMotion)} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-16">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-white/45 uppercase">
          {labelFor(projectId)}
        </p>
        <p className="mt-1 truncate text-sm font-medium text-white/85">{title}</p>
      </div>
    </div>
  );
}

function labelFor(id: string) {
  switch (id) {
    case "trade-finance":
      return "Trade · LC / Bills / SWIFT";
    case "retail360":
      return "Retail banking · Mobile";
    case "banking-onboarding":
      return "Onboarding · KYC";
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

function Scene({ id, reduced }: { id: string; reduced: boolean }) {
  switch (id) {
    case "trade-finance":
      return <TradeFinanceScene reduced={reduced} />;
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
      return <TradeFinanceScene reduced={reduced} />;
  }
}

function Backdrop({ from, to }: { from: string; to: string }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        background: `radial-gradient(ellipse 70% 60% at 20% 15%, ${from}, transparent 55%), radial-gradient(ellipse 60% 50% at 90% 80%, ${to}, transparent 50%), linear-gradient(160deg,#06080f,#0a1220)`,
      }}
    />
  );
}

function TradeFinanceScene({ reduced }: { reduced: boolean }) {
  const steps = ["Import LC", "Lodgement", "Examination", "Retirement", "SWIFT"];
  return (
    <>
      <Backdrop from="#1d4ed866" to="#38bdf833" />
      <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:40px_40px]" />
      <div className="absolute left-[8%] top-[18%] right-[8%] space-y-2.5">
        {steps.map((step, i) => (
          <motion.div
            key={step}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 backdrop-blur-sm"
            animate={
              reduced
                ? undefined
                : { opacity: [0.45, 1, 0.45], x: [0, 4, 0] }
            }
            transition={{
              duration: 3.2,
              delay: i * 0.35,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="size-2 rounded-full bg-sky-400" />
            <span className="text-xs font-medium text-white/85">{step}</span>
            <span className="ml-auto text-[10px] text-white/40">
              {i < 4 ? "in flow" : "dispatch"}
            </span>
          </motion.div>
        ))}
      </div>
      <motion.div
        className="absolute bottom-[28%] left-0 right-0 overflow-hidden border-y border-sky-400/20 bg-sky-400/5 py-2"
        animate={reduced ? undefined : { opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.4, repeat: Infinity }}
      >
        <motion.p
          className="whitespace-nowrap text-[11px] tracking-wide text-sky-200/80"
          animate={reduced ? undefined : { x: ["0%", "-50%"] }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        >
          MT700 · MT707 · MT799 · DOCUMENT CHECK · RULE ENGINE · MAKER-CHECKER ·
          MT700 · MT707 · MT799 · DOCUMENT CHECK · RULE ENGINE · MAKER-CHECKER ·
        </motion.p>
      </motion.div>
    </>
  );
}

function RetailScene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <Backdrop from="#0369a155" to="#7dd3fc33" />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative h-[78%] w-[42%] rounded-[1.6rem] border border-white/20 bg-[#0b1524] p-2 shadow-2xl"
          animate={reduced ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="h-full overflow-hidden rounded-[1.2rem] bg-gradient-to-b from-[#102033] to-[#0a121c] p-3">
            <div className="mb-3 h-1.5 w-10 rounded-full bg-white/20" />
            <p className="text-[10px] text-white/45">Accounts</p>
            <p className="mt-1 text-sm font-semibold text-white">₹ 2,48,920</p>
            <div className="mt-4 space-y-2">
              {["Transfers", "Cards", "Investments"].map((item, i) => (
                <motion.div
                  key={item}
                  className="rounded-lg bg-white/5 px-2.5 py-2 text-[10px] text-white/75"
                  animate={
                    reduced ? undefined : { opacity: [0.5, 1, 0.5] }
                  }
                  transition={{
                    duration: 2.6,
                    delay: i * 0.4,
                    repeat: Infinity,
                  }}
                >
                  {item}
                </motion.div>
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
    { label: "Review", done: false },
    { label: "Approved", done: false },
  ];
  return (
    <>
      <Backdrop from="#1e40af55" to="#93c5fd33" />
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <div className="w-full max-w-sm space-y-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.label}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3"
              animate={
                reduced
                  ? undefined
                  : {
                      borderColor:
                        i === 2
                          ? [
                              "rgba(255,255,255,0.1)",
                              "rgba(96,165,250,0.7)",
                              "rgba(255,255,255,0.1)",
                            ]
                          : "rgba(255,255,255,0.1)",
                    }
              }
              transition={{ duration: 2.2, repeat: Infinity }}
            >
              <span
                className={`flex size-7 items-center justify-center rounded-full text-[11px] font-semibold ${
                  step.done
                    ? "bg-sky-400 text-slate-950"
                    : "border border-white/25 text-white/70"
                }`}
              >
                {step.done ? "✓" : i + 1}
              </span>
              <div>
                <p className="text-sm font-medium text-white">{step.label}</p>
                <p className="text-[11px] text-white/45">
                  {step.done ? "Complete" : i === 2 ? "In progress" : "Queued"}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}

function OneThriveScene({ reduced }: { reduced: boolean }) {
  const nodes = [
    { x: "20%", y: "30%" },
    { x: "55%", y: "22%" },
    { x: "75%", y: "48%" },
    { x: "40%", y: "62%" },
    { x: "22%", y: "70%" },
  ];
  return (
    <>
      <Backdrop from="#2563eb55" to="#60a5fa33" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <motion.path
          d="M20 30 L55 22 L75 48 L40 62 L22 70 Z"
          fill="none"
          stroke="rgba(147,197,253,0.35)"
          strokeWidth="0.4"
          animate={reduced ? undefined : { opacity: [0.25, 0.7, 0.25] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </svg>
      {nodes.map((node, i) => (
        <motion.span
          key={i}
          className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300 shadow-[0_0_20px_rgba(125,211,252,0.8)]"
          style={{ left: node.x, top: node.y }}
          animate={
            reduced ? undefined : { scale: [1, 1.35, 1], opacity: [0.6, 1, 0.6] }
          }
          transition={{ duration: 2.4, delay: i * 0.25, repeat: Infinity }}
        />
      ))}
      <motion.div
        className="absolute left-1/2 top-1/2 w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-sm"
        animate={reduced ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <p className="text-[11px] text-white/50">Team pulse</p>
        <p className="mt-1 text-sm font-semibold text-white">Engagement +18%</p>
      </motion.div>
    </>
  );
}

function GeoScene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <Backdrop from="#0e749055" to="#67e8f933" />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative size-48 rounded-full border border-cyan-300/30"
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute inset-4 rounded-full border border-dashed border-cyan-200/25" />
          <div className="absolute inset-[28%] rounded-full bg-gradient-to-br from-cyan-400/20 to-transparent" />
          {[0, 50, 120, 200, 280].map((deg, i) => (
            <motion.span
              key={deg}
              className="absolute left-1/2 top-1/2 size-2 rounded-full bg-cyan-300"
              style={{
                transform: `rotate(${deg}deg) translate(5.4rem) rotate(-${deg}deg)`,
              }}
              animate={
                reduced ? undefined : { opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] }
              }
              transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
            />
          ))}
        </motion.div>
      </div>
      <motion.div
        className="absolute right-[12%] top-[22%] rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-[11px] text-cyan-100/80"
        animate={reduced ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity }}
      >
        Hotspot cluster · APAC
      </motion.div>
    </>
  );
}

function MptScene({ reduced }: { reduced: boolean }) {
  const bars = [28, 46, 34, 62, 48, 70, 55, 78];
  return (
    <>
      <Backdrop from="#1d4ed855" to="#a5b4fc33" />
      <div className="absolute inset-x-[10%] bottom-[30%] top-[22%] flex items-end gap-2">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-md bg-gradient-to-t from-blue-600/40 to-sky-300/80"
            animate={
              reduced
                ? { height: `${h}%` }
                : { height: [`${h * 0.7}%`, `${h}%`, `${h * 0.85}%`] }
            }
            transition={{ duration: 2.8, delay: i * 0.12, repeat: Infinity }}
          />
        ))}
      </div>
      <svg
        className="absolute inset-x-[8%] top-[20%] h-[45%] w-[84%]"
        viewBox="0 0 100 40"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0 30 C 15 28, 25 18, 40 20 S 70 8, 100 12"
          fill="none"
          stroke="rgba(191,219,254,0.85)"
          strokeWidth="1.2"
          animate={reduced ? undefined : { pathLength: [0.2, 1, 0.2] }}
          transition={{ duration: 4.5, repeat: Infinity }}
        />
      </svg>
      <p className="absolute left-[10%] top-[14%] text-[11px] text-white/50">
        Efficient frontier
      </p>
    </>
  );
}

function VisionScene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <Backdrop from="#4338ca55" to="#818cf833" />
      <div className="absolute inset-[12%] rounded-2xl border border-white/15 bg-black/25">
        <div className="absolute left-3 top-3 size-4 border-l-2 border-t-2 border-violet-200/70" />
        <div className="absolute right-3 top-3 size-4 border-r-2 border-t-2 border-violet-200/70" />
        <div className="absolute bottom-3 left-3 size-4 border-b-2 border-l-2 border-violet-200/70" />
        <div className="absolute bottom-3 right-3 size-4 border-b-2 border-r-2 border-violet-200/70" />

        <motion.div
          className="absolute left-[18%] top-[28%] h-16 w-24 rounded-md border border-sky-300/80"
          animate={
            reduced ? undefined : { x: [0, 18, 0], y: [0, 8, 0] }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="absolute -top-5 left-0 rounded bg-sky-400/90 px-1.5 py-0.5 text-[9px] font-semibold text-slate-950">
            person 0.94
          </span>
        </motion.div>

        <motion.div
          className="absolute right-[16%] bottom-[24%] h-12 w-20 rounded-md border border-indigo-300/80"
          animate={
            reduced ? undefined : { scale: [1, 1.05, 1], opacity: [0.7, 1, 0.7] }
          }
          transition={{ duration: 2.2, repeat: Infinity }}
        >
          <span className="absolute -top-5 left-0 rounded bg-indigo-300/90 px-1.5 py-0.5 text-[9px] font-semibold text-slate-950">
            sign 0.87
          </span>
        </motion.div>

        <motion.div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-200 to-transparent"
          animate={reduced ? undefined : { y: [0, 180, 0] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "linear" }}
        />
      </div>
    </>
  );
}
