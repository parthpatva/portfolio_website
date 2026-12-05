"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { EndCard, Hud } from "@/components/games/ArcadeUI";
import { readBest, writeBest } from "@/components/games/scores";

const ID = "cipher";

const PHRASES = [
  "spring boot serves the product",
  "clean workflows need clear rules",
  "machine learning finds patterns",
  "kafka moves events in order",
  "approvals keep audit trails safe",
  "neural nets learn from data",
  "redis remembers hot keys fast",
  "apis connect product to users",
  "clean code outlives deadlines",
  "latency hides in the network",
  "encryption protects the message",
  "good systems fail gracefully",
];

function shiftChar(ch: string, n: number) {
  if (ch < "a" || ch > "z") return ch;
  return String.fromCharCode(((ch.charCodeAt(0) - 97 + n) % 26) + 97);
}

function encode(text: string, n: number) {
  return text
    .split("")
    .map((c) => shiftChar(c, n))
    .join("");
}

function nextRound(exclude?: string) {
  const pool = PHRASES.filter((p) => p !== exclude);
  const plain = pool[Math.floor(Math.random() * pool.length)] ?? PHRASES[0];
  const rot = 1 + Math.floor(Math.random() * 12);
  return { plain, rot, cipher: encode(plain, rot) };
}

export function CipherSprint({ onExit }: { onExit: () => void }) {
  const [round, setRound] = useState(() => nextRound());
  const [guess, setGuess] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [seconds, setSeconds] = useState(22);
  const [flash, setFlash] = useState<"ok" | "bad" | null>(null);
  const [alive, setAlive] = useState(true);

  useEffect(() => {
    setBest(readBest(ID));
  }, []);

  useEffect(() => {
    if (!alive) return;
    const id = window.setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          window.clearInterval(id);
          setAlive(false);
          setBest(writeBest(ID, score));
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [alive, score]);

  const tip = useMemo(
    () =>
      `Caesar cipher · each letter shifts forward by ROT-${round.rot}. Decode before the clock dies.`,
    [round.rot],
  );

  const submit = useCallback(() => {
    if (!alive) return;
    const normalized = guess.trim().toLowerCase().replace(/\s+/g, " ");
    if (normalized === round.plain) {
      const gained = 10 + streak * 2 + Math.max(0, seconds);
      setScore((s) => s + gained);
      setStreak((s) => s + 1);
      setFlash("ok");
      setGuess("");
      setRound((prev) => nextRound(prev.plain));
      setSeconds((s) => Math.min(28, s + 4));
    } else {
      setStreak(0);
      setFlash("bad");
      setSeconds((s) => Math.max(0, s - 3));
    }
    window.setTimeout(() => setFlash(null), 420);
  }, [alive, guess, round.plain, seconds, streak]);

  if (!alive) {
    return (
      <EndCard
        title="Cipher Sprint"
        score={score}
        best={best}
        lesson="You practiced a Caesar cipher — a simple ancestor of modern encryption. Real systems use AES and public-key crypto, but the idea stays the same: transform a message with a key."
        onAgain={() => {
          setRound(nextRound());
          setGuess("");
          setScore(0);
          setStreak(0);
          setSeconds(22);
          setAlive(true);
          setBest(readBest(ID));
        }}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="flex h-full flex-col">
      <Hud
        title="Cipher Sprint"
        score={score}
        best={best}
        meta={`Streak ${streak} · ${seconds}s`}
        onExit={onExit}
      />
      <div className="flex min-h-0 flex-1 flex-col justify-center gap-6 px-5 py-6 sm:px-8">
        <p className="text-sm text-teal-200/70">{tip}</p>
        <div
          className={`rounded-2xl border px-4 py-5 font-mono text-lg tracking-wide sm:text-xl ${
            flash === "ok"
              ? "border-teal-300/50 bg-teal-400/10 text-teal-100"
              : flash === "bad"
                ? "border-rose-400/40 bg-rose-500/10 text-rose-100"
                : "border-white/10 bg-white/[0.03] text-teal-50"
          }`}
        >
          {round.cipher}
        </div>
        <label className="block">
          <span className="text-xs font-medium tracking-wide text-white/45 uppercase">
            Decoded message
          </span>
          <input
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") submit();
            }}
            autoFocus
            className="mt-2 w-full rounded-xl border border-white/15 bg-black/30 px-4 py-3 text-base text-white outline-none placeholder:text-white/30 focus:border-teal-300/50"
            placeholder="type the plain English…"
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
          />
        </label>
        <button
          type="button"
          onClick={submit}
          className="inline-flex h-11 w-fit items-center rounded-full bg-teal-400 px-5 text-sm font-semibold text-slate-950"
        >
          Decode
        </button>
      </div>
    </div>
  );
}
