"use client";

import { motion, useReducedMotion } from "framer-motion";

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
  const showCaption = variant === "card";

  return (
    <div
      className={`relative isolate overflow-hidden bg-[#070b14] ${className}`}
      aria-hidden
    >
      <Scene
        id={projectId}
        reduced={Boolean(prefersReducedMotion)}
        compact={variant === "sheet"}
      />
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
        background: `radial-gradient(ellipse 65% 55% at 18% 20%, ${from}, transparent 58%), radial-gradient(ellipse 55% 45% at 88% 78%, ${to}, transparent 52%), linear-gradient(165deg,#070b14 0%,#0b1220 100%)`,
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
  const steps = ["LC", "Lodge", "Examine", "Retire", "SWIFT"];

  return (
    <>
      <Backdrop from="#1d4ed855" to="#38bdf822" />
      <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.07)_1px,transparent_1px)] [background-size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />

      <div
        className={`absolute inset-x-0 flex flex-col items-center justify-center px-6 ${
          compact ? "top-[12%] bottom-[12%]" : "top-[10%] bottom-[22%]"
        }`}
      >
        <p className="mb-5 text-[11px] font-medium tracking-[0.18em] text-sky-200/70 uppercase">
          Instrument lifecycle
        </p>

        <div className="flex w-full max-w-md items-center justify-between gap-1">
          {steps.map((step, i) => (
            <div key={step} className="flex flex-1 items-center">
              <div className="flex w-full flex-col items-center gap-2">
                <motion.span
                  className="flex size-9 items-center justify-center rounded-full border border-sky-300/35 bg-sky-400/10 text-[11px] font-semibold text-sky-100"
                  animate={
                    reduced
                      ? undefined
                      : {
                          borderColor: [
                            "rgba(125,211,252,0.25)",
                            "rgba(125,211,252,0.9)",
                            "rgba(125,211,252,0.25)",
                          ],
                          backgroundColor: [
                            "rgba(56,189,248,0.08)",
                            "rgba(56,189,248,0.22)",
                            "rgba(56,189,248,0.08)",
                          ],
                        }
                  }
                  transition={{
                    duration: 2.8,
                    delay: i * 0.45,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  {i + 1}
                </motion.span>
                <span className="text-[10px] font-medium text-white/70">
                  {step}
                </span>
              </div>
              {i < steps.length - 1 ? (
                <motion.span
                  className="mb-5 h-px flex-1 bg-gradient-to-r from-sky-300/40 to-sky-300/10"
                  animate={
                    reduced ? undefined : { opacity: [0.25, 0.85, 0.25] }
                  }
                  transition={{
                    duration: 2.8,
                    delay: i * 0.45,
                    repeat: Infinity,
                  }}
                />
              ) : null}
            </div>
          ))}
        </div>

        <motion.div
          className="mt-6 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[11px] text-white/60"
          animate={reduced ? undefined : { opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          Maker–checker · Rule engine · Correspondence
        </motion.div>
      </div>
    </>
  );
}

function RetailScene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <Backdrop from="#0369a14d" to="#7dd3fc22" />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative h-[72%] w-[38%] rounded-[1.5rem] border border-white/15 bg-[#0b1524] p-1.5 shadow-2xl"
          animate={reduced ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="h-full rounded-[1.15rem] bg-gradient-to-b from-[#12233a] to-[#0a121c] p-3">
            <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-white/20" />
            <p className="text-[10px] text-white/45">Accounts</p>
            <p className="mt-1 text-sm font-semibold text-white">₹ 2,48,920</p>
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
    { label: "Approved", done: false },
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
                  ? "border-sky-300/50 bg-sky-400/10"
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
                    ? "bg-sky-400 text-slate-950"
                    : step.active
                      ? "border border-sky-300/70 text-sky-100"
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
          className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300"
          style={{ left: node.x, top: node.y }}
          animate={
            reduced ? undefined : { scale: [1, 1.25, 1], opacity: [0.55, 1, 0.55] }
          }
          transition={{ duration: 2.8, delay: i * 0.3, repeat: Infinity }}
        />
      ))}
      <div className="absolute left-1/2 top-1/2 w-[52%] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3 backdrop-blur-sm">
        <p className="text-[10px] text-white/45">Team pulse</p>
        <p className="mt-0.5 text-sm font-semibold text-white">Engagement +18%</p>
      </div>
    </>
  );
}

function GeoScene({ reduced }: { reduced: boolean }) {
  return (
    <>
      <Backdrop from="#0e74904d" to="#67e8f922" />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="relative size-40 rounded-full border border-cyan-300/25"
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute inset-5 rounded-full border border-dashed border-cyan-200/20" />
          <div className="absolute inset-[30%] rounded-full bg-cyan-400/10" />
          {[30, 110, 200, 290].map((deg) => (
            <span
              key={deg}
              className="absolute left-1/2 top-1/2 size-1.5 rounded-full bg-cyan-300"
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
      <Backdrop from="#1d4ed84d" to="#a5b4fc22" />
      <div className="absolute inset-x-[12%] bottom-[24%] top-[28%] flex items-end gap-2">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t-md bg-gradient-to-t from-blue-700/35 to-sky-300/75"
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
          className="absolute left-[16%] top-[26%] h-14 w-[5.5rem] rounded-md border border-sky-300/70"
          animate={reduced ? undefined : { x: [0, 12, 0], y: [0, 6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="absolute -top-4 left-0 rounded bg-sky-300 px-1.5 py-0.5 text-[9px] font-semibold text-slate-950">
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
