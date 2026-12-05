"use client";

import { useEffect, useMemo, useState } from "react";
import { EndCard, Hud } from "@/components/games/ArcadeUI";
import { readBest, writeBest } from "@/components/games/scores";

const ID = "binary";

function randomTarget(bitCount: number) {
  const max = 2 ** bitCount - 1;
  return 1 + Math.floor(Math.random() * max);
}

export function BinaryBloom({ onExit }: { onExit: () => void }) {
  const [bits, setBits] = useState(4);
  const [target, setTarget] = useState(() => randomTarget(4));
  const [flags, setFlags] = useState<boolean[]>(() => Array(4).fill(false));
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [seconds, setSeconds] = useState(18);
  const [alive, setAlive] = useState(true);
  const [streak, setStreak] = useState(0);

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
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [alive]);

  useEffect(() => {
    if (alive) return;
    setBest(writeBest(ID, score));
  }, [alive, score]);

  const value = useMemo(
    () =>
      flags.reduce(
        (sum, on, i) => sum + (on ? 2 ** (flags.length - 1 - i) : 0),
        0,
      ),
    [flags],
  );

  const toggle = (index: number) => {
    if (!alive) return;
    setFlags((prev) => {
      const next = prev.map((v, i) => (i === index ? !v : v));
      const nextValue = next.reduce(
        (sum, on, i) => sum + (on ? 2 ** (next.length - 1 - i) : 0),
        0,
      );
      if (nextValue === target) {
        window.setTimeout(() => {
          setStreak((s) => {
            const ns = s + 1;
            setScore((sc) => sc + 12 + s * 3 + bits * 2 + Math.max(0, seconds));
            setSeconds((sec) => Math.min(24, sec + 3));
            const nextBits = Math.min(8, bits + (ns % 3 === 0 ? 1 : 0));
            setBits(nextBits);
            setFlags(Array(nextBits).fill(false));
            setTarget(randomTarget(nextBits));
            return ns;
          });
        }, 0);
      }
      return next;
    });
  };

  if (!alive) {
    return (
      <EndCard
        title="Binary Bloom"
        score={score}
        best={best}
        lesson="Binary is base-2. Each bit is a power of two (1, 2, 4, 8…). Computers store everything this way — numbers, text, even your score."
        onAgain={() => {
          setBits(4);
          setFlags(Array(4).fill(false));
          setTarget(randomTarget(4));
          setScore(0);
          setStreak(0);
          setSeconds(18);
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
        title="Binary Bloom"
        score={score}
        best={best}
        meta={`Streak ${streak} · ${seconds}s · ${bits}-bit`}
        onExit={onExit}
      />
      <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-6 px-5 py-6">
        <p className="max-w-md text-center text-sm text-teal-200/70">
          Flip bits until the value matches the target. More bits unlock as you
          streak — there is no final level.
        </p>

        <div className="text-center">
          <p className="text-xs tracking-wide text-white/40 uppercase">
            Target
          </p>
          <p className="font-display mt-1 text-4xl font-semibold tabular-nums text-white">
            {target}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {flags.map((on, i) => {
            const power = 2 ** (flags.length - 1 - i);
            return (
              <button
                key={`${bits}-${i}`}
                type="button"
                onClick={() => toggle(i)}
                className={`flex h-20 w-[3.4rem] flex-col items-center justify-center rounded-2xl border transition sm:h-24 sm:w-16 ${
                  on
                    ? "border-teal-300/50 bg-teal-400/20 text-teal-50"
                    : "border-white/12 bg-white/[0.03] text-white/45"
                }`}
              >
                <span className="font-mono text-2xl font-semibold">
                  {on ? "1" : "0"}
                </span>
                <span className="mt-1 text-[10px] text-white/35">{power}</span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-sm text-white/55">
          value = <span className="text-teal-200">{value}</span>
        </p>
      </div>
    </div>
  );
}
