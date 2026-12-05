"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, X } from "lucide-react";
import { CipherSprint } from "@/components/games/CipherSprint";
import { StackGuard } from "@/components/games/StackGuard";
import { BinaryBloom } from "@/components/games/BinaryBloom";
import {
  OPEN_ARCADE_EVENT,
  openArcade,
  readBest,
} from "@/components/games/scores";

type Screen = "lobby" | "cipher" | "stack" | "binary";

const DOORS: Array<{
  id: Screen;
  title: string;
  vibe: string;
  learn: string;
  scoreId: string;
}> = [
  {
    id: "cipher",
    title: "Cipher Sprint",
    vibe: "Crack shifting messages against the clock.",
    learn: "Crypto intuition",
    scoreId: "cipher",
  },
  {
    id: "stack",
    title: "Stack Guard",
    vibe: "Keep a call stack alive as ops flood in.",
    learn: "Computer science",
    scoreId: "stack",
  },
  {
    id: "binary",
    title: "Binary Bloom",
    vibe: "Compose numbers from bits — then more bits.",
    learn: "How machines count",
    scoreId: "binary",
  },
];

export function ArcadePortal() {
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [screen, setScreen] = useState<Screen>("lobby");
  const [bests, setBests] = useState<Record<string, number>>({});

  useEffect(() => {
    const onOpen = () => {
      setOpen(true);
      setScreen("lobby");
      setBests({
        cipher: readBest("cipher"),
        stack: readBest("stack"),
        binary: readBest("binary"),
      });
    };
    window.addEventListener(OPEN_ARCADE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_ARCADE_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (screen === "lobby") setOpen(false);
        else setScreen("lobby");
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, screen]);

  return (
    <>
      <button
        type="button"
        onClick={() => openArcade()}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-border bg-elevated/95 px-3.5 py-2.5 text-sm font-medium text-foreground shadow-[0_12px_40px_-18px_rgba(13,148,136,0.55)] backdrop-blur-md hover:border-accent hover:text-accent"
        aria-label="Open the brain-break arcade"
      >
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-accent" />
        </span>
        <Sparkles className="size-3.5 text-accent" aria-hidden />
        Brain break
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#05090c]/92 p-3 backdrop-blur-md sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Brain break arcade"
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 10, scale: 0.99 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
              className="relative flex h-[min(92svh,820px)] w-full max-w-4xl flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0a1216] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.7)]"
            >
              {screen === "lobby" ? (
                <Lobby
                  bests={bests}
                  onPick={(id) => setScreen(id)}
                  onClose={() => setOpen(false)}
                />
              ) : null}
              {screen === "cipher" ? (
                <CipherSprint onExit={() => setScreen("lobby")} />
              ) : null}
              {screen === "stack" ? (
                <StackGuard onExit={() => setScreen("lobby")} />
              ) : null}
              {screen === "binary" ? (
                <BinaryBloom onExit={() => setScreen("lobby")} />
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function Lobby({
  bests,
  onPick,
  onClose,
}: {
  bests: Record<string, number>;
  onPick: (id: Screen) => void;
  onClose: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7 sm:py-5">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] text-teal-300/80 uppercase">
            Hidden arcade
          </p>
          <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Brain break
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/55">
            Not a portfolio section — a side door. Learn a little computer
            science while you play. Every run gets harder. Escape anytime.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 text-white/70 hover:text-white"
          aria-label="Close arcade"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="grid min-h-0 flex-1 gap-3 overflow-y-auto p-4 sm:grid-cols-3 sm:p-6">
        {DOORS.map((door) => (
          <button
            key={door.id}
            type="button"
            onClick={() => onPick(door.id)}
            className="group flex flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-4 text-left transition hover:border-teal-300/40 hover:from-teal-400/10"
          >
            <span className="text-[11px] font-medium tracking-wide text-teal-300/70 uppercase">
              {door.learn}
            </span>
            <span className="font-display mt-2 text-lg font-semibold text-white">
              {door.title}
            </span>
            <span className="mt-2 flex-1 text-sm leading-relaxed text-white/55">
              {door.vibe}
            </span>
            <span className="mt-4 text-xs tabular-nums text-white/40">
              Best {bests[door.scoreId] ?? 0}
            </span>
            <span className="mt-3 text-sm font-medium text-teal-300 opacity-80 transition group-hover:opacity-100">
              Enter →
            </span>
          </button>
        ))}
      </div>

      <p className="border-t border-white/10 px-5 py-3 text-center text-xs text-white/35 sm:px-7">
        Tip: open anytime from the corner chip, or ⌘/Ctrl+K → “Brain break”
      </p>
    </div>
  );
}
