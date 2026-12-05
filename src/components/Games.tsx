"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { SnakeGame } from "@/components/games/SnakeGame";
import { OrbitGame } from "@/components/games/OrbitGame";
import { PulseGame } from "@/components/games/PulseGame";
import { readBest } from "@/components/games/scores";
import { appleTween } from "@/lib/motion";

type GameId = "snake" | "orbit" | "pulse";

const GAMES: Array<{
  id: GameId;
  title: string;
  tag: string;
  description: string;
}> = [
  {
    id: "snake",
    title: "Aqua Snake",
    tag: "Endless",
    description: "Grow forever. One wrong turn and you're done.",
  },
  {
    id: "orbit",
    title: "Orbit Dodge",
    tag: "Survival",
    description: "Circle the core and weave through inbound rocks.",
  },
  {
    id: "pulse",
    title: "Pulse Gates",
    tag: "Flyer",
    description: "Pulse through endless gates as the gaps get tighter.",
  },
];

export function Games() {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState<GameId>("snake");
  const [bests, setBests] = useState<Record<GameId, number>>({
    snake: 0,
    orbit: 0,
    pulse: 0,
  });

  useEffect(() => {
    setBests({
      snake: readBest("snake"),
      orbit: readBest("orbit"),
      pulse: readBest("pulse"),
    });
  }, [active]);

  return (
    <section
      id="games"
      aria-labelledby="games-heading"
      className="site-section border-t border-border"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow="Play"
          title="Time-passing games"
          description="Three endless mini-games built into the site. Beat your own best — there is no finish line."
        />
        <h2 id="games-heading" className="sr-only">
          Games
        </h2>

        <div className="grid gap-3 sm:grid-cols-3">
          {GAMES.map((game, i) => {
            const selected = active === game.id;
            return (
              <motion.button
                key={game.id}
                type="button"
                onClick={() => setActive(game.id)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  ...appleTween(0.4),
                  delay: prefersReducedMotion ? 0 : i * 0.04,
                }}
                className={`rounded-[1.15rem] border p-4 text-left transition ${
                  selected
                    ? "border-accent bg-accent/[0.07]"
                    : "border-border bg-elevated hover:border-foreground/20"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-base font-semibold text-foreground">
                    {game.title}
                  </p>
                  <span className="rounded-full border border-border px-2 py-0.5 text-[11px] font-medium text-muted">
                    {game.tag}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {game.description}
                </p>
                <p className="mt-3 text-xs tabular-nums text-accent">
                  Best {bests[game.id]}
                </p>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          key={active}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={appleTween(0.35)}
          className="mt-6 overflow-hidden rounded-[1.35rem] border border-border bg-elevated"
        >
          <div className="h-[min(34rem,72vh)]">
            {active === "snake" ? <SnakeGame active /> : null}
            {active === "orbit" ? <OrbitGame active /> : null}
            {active === "pulse" ? <PulseGame active /> : null}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
