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
import { lockPageScroll, unlockPageScroll } from "@/components/SmoothScroll";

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
    lockPageScroll();
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockPageScroll();
    };
  }, [open, screen]);

  return (
    <>
      <button
        type="button"
        onClick={() => openArcade()}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-soft border border-border bg-elevated/95 px-3.5 py-2.5 text-sm font-medium text-foreground backdrop-blur-md hover:border-foreground/25 hover:text-accent"
        aria-label="Open the brain-break arcade"
      >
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
              className="relative flex h-[min(92svh,820px)] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-white/10 bg-[#0a1216] shadow-[0_24px_80px_-20px_rgba(0,0,0,0.65)]"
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
          <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-accent uppercase">
            Hidden arcade
          </p>
          <h2 className="font-display mt-1 text-2xl tracking-tight text-white sm:text-3xl">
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
          className="inline-flex size-9 items-center justify-center rounded-soft border border-white/15 text-white/70 hover:text-white"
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
            className="group flex flex-col rounded-sm border border-white/10 bg-white/[0.04] p-4 text-left transition hover:border-accent/35 hover:bg-accent/[0.06]"
          >
            <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent/80 uppercase">
              {door.learn}
            </span>
            <span className="font-display mt-2 text-lg text-white">
              {door.title}
            </span>
            <span className="mt-2 flex-1 text-sm leading-relaxed text-white/55">
              {door.vibe}
            </span>
            <span className="mt-4 text-xs tabular-nums text-white/40">
              Best {bests[door.scoreId] ?? 0}
            </span>
            <span className="mt-3 text-sm font-medium text-accent opacity-80 transition group-hover:opacity-100">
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
