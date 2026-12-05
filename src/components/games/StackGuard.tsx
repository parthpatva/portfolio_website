"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EndCard, Hud } from "@/components/games/ArcadeUI";
import { readBest, writeBest } from "@/components/games/scores";

const ID = "stack";
const MIN = 1;
const MAX = 6;

type Op = "PUSH" | "POP";

function nextOp(height: number): Op {
  if (height <= MIN) return "PUSH";
  if (height >= MAX) return "POP";
  return Math.random() < 0.55 ? "PUSH" : "POP";
}

export function StackGuard({ onExit }: { onExit: () => void }) {
  const [height, setHeight] = useState(3);
  const [op, setOp] = useState<Op>("PUSH");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [deadline, setDeadline] = useState(2200);
  const [leftMs, setLeftMs] = useState(2200);
  const [alive, setAlive] = useState(true);
  const [combo, setCombo] = useState(0);
  const heightRef = useRef(3);
  const opRef = useRef<Op>("PUSH");
  const scoreRef = useRef(0);
  const deadlineRef = useRef(2200);

  useEffect(() => {
    setBest(readBest(ID));
  }, []);

  useEffect(() => {
    heightRef.current = height;
  }, [height]);
  useEffect(() => {
    opRef.current = op;
  }, [op]);
  useEffect(() => {
    scoreRef.current = score;
  }, [score]);
  useEffect(() => {
    deadlineRef.current = deadline;
  }, [deadline]);

  const fail = useCallback(() => {
    setAlive(false);
    setBest(writeBest(ID, scoreRef.current));
  }, []);

  const apply = useCallback(
    (choice: Op) => {
      if (!alive) return;
      if (choice !== opRef.current) {
        fail();
        return;
      }
      let next = heightRef.current;
      if (choice === "PUSH") next += 1;
      else next -= 1;
      if (next < MIN || next > MAX) {
        fail();
        return;
      }
      const gained = 8 + combo * 2;
      setScore((s) => s + gained);
      setCombo((c) => c + 1);
      setHeight(next);
      const tighter = Math.max(780, deadlineRef.current - 35);
      setDeadline(tighter);
      setLeftMs(tighter);
      const following = nextOp(next);
      setOp(following);
    },
    [alive, combo, fail],
  );

  useEffect(() => {
    if (!alive) return;
    const started = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - started;
      const remain = Math.max(0, deadline - elapsed);
      setLeftMs(remain);
      if (remain <= 0) {
        fail();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [alive, deadline, op, fail]);

  useEffect(() => {
    if (!alive) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        e.preventDefault();
        apply("PUSH");
      }
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
        e.preventDefault();
        apply("POP");
      }
    };
    window.addEventListener("keydown", onKey, { passive: false });
    return () => window.removeEventListener("keydown", onKey);
  }, [alive, apply]);

  if (!alive) {
    return (
      <EndCard
        title="Stack Guard"
        score={score}
        best={best}
        lesson="A call stack is LIFO — last in, first out. PUSH adds a frame, POP removes one. Overflow and underflow are how real programs crash. You just kept a stack in its safe band under time pressure."
        onAgain={() => {
          setHeight(3);
          setOp("PUSH");
          setScore(0);
          setCombo(0);
          setDeadline(2200);
          setLeftMs(2200);
          setAlive(true);
          setBest(readBest(ID));
        }}
        onExit={onExit}
      />
    );
  }

  const ratio = leftMs / deadline;

  return (
    <div className="flex h-full flex-col">
      <Hud
        title="Stack Guard"
        score={score}
        best={best}
        meta={`Combo ${combo} · keep height ${MIN}–${MAX}`}
        onExit={onExit}
      />
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-6 px-5 py-6">
        <p className="max-w-md text-center text-sm text-teal-200/70">
          Incoming instruction must keep the stack safe. Match it before the
          bar empties — speed ramps forever.
        </p>

        <div className="h-1.5 w-full max-w-sm overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-300 to-cyan-400 transition-[width] duration-75"
            style={{ width: `${ratio * 100}%` }}
          />
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-8 py-4 font-mono text-2xl font-semibold tracking-[0.2em] text-teal-100">
          {op}
        </div>

        <div className="flex h-52 w-28 flex-col-reverse gap-1 rounded-xl border border-white/10 bg-black/40 p-2">
          {Array.from({ length: MAX }).map((_, i) => {
            const filled = i < height;
            return (
              <div
                key={i}
                className={`flex-1 rounded-md ${
                  filled
                    ? "bg-gradient-to-r from-teal-500 to-cyan-400"
                    : "bg-white/[0.04]"
                }`}
              />
            );
          })}
        </div>
        <p className="font-mono text-sm text-white/55">height = {height}</p>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => apply("PUSH")}
            className="inline-flex h-11 min-w-[7rem] items-center justify-center rounded-full bg-teal-400 text-sm font-semibold text-slate-950"
          >
            PUSH ↑
          </button>
          <button
            type="button"
            onClick={() => apply("POP")}
            className="inline-flex h-11 min-w-[7rem] items-center justify-center rounded-full border border-white/20 text-sm font-semibold text-white"
          >
            POP ↓
          </button>
        </div>
      </div>
    </div>
  );
}
