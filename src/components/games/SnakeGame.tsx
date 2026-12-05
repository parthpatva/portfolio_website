"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GameShell } from "@/components/games/GameShell";
import { readBest, writeBest } from "@/components/games/scores";

const ID = "snake";
const CELL = 16;
const COLS = 24;
const ROWS = 18;

type Point = { x: number; y: number };
type Dir = "up" | "down" | "left" | "right";

const OPPOSITE: Record<Dir, Dir> = {
  up: "down",
  down: "up",
  left: "right",
  right: "left",
};

function randomFood(snake: Point[]): Point {
  while (true) {
    const next = {
      x: Math.floor(Math.random() * COLS),
      y: Math.floor(Math.random() * ROWS),
    };
    if (!snake.some((s) => s.x === next.x && s.y === next.y)) return next;
  }
}

export function SnakeGame({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const snakeRef = useRef<Point[]>([
    { x: 8, y: 9 },
    { x: 7, y: 9 },
    { x: 6, y: 9 },
  ]);
  const dirRef = useRef<Dir>("right");
  const pendingDir = useRef<Dir>("right");
  const foodRef = useRef<Point>({ x: 16, y: 9 });
  const scoreRef = useRef(0);
  const statusRef = useRef<"ready" | "playing" | "over">("ready");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [status, setStatus] = useState<"ready" | "playing" | "over">("ready");

  const reset = useCallback(() => {
    snakeRef.current = [
      { x: 8, y: 9 },
      { x: 7, y: 9 },
      { x: 6, y: 9 },
    ];
    dirRef.current = "right";
    pendingDir.current = "right";
    foodRef.current = randomFood(snakeRef.current);
    scoreRef.current = 0;
    statusRef.current = "ready";
    setScore(0);
    setStatus("ready");
    setBest(readBest(ID));
  }, []);

  useEffect(() => {
    setBest(readBest(ID));
  }, []);

  useEffect(() => {
    if (!active) return;

    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, Dir> = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right",
        w: "up",
        s: "down",
        a: "left",
        d: "right",
        W: "up",
        S: "down",
        A: "left",
        D: "right",
      };
      const next = map[e.key];
      if (!next) return;
      e.preventDefault();
      if (statusRef.current === "over") return;
      if (statusRef.current === "ready") {
        statusRef.current = "playing";
        setStatus("playing");
      }
      if (next !== OPPOSITE[dirRef.current]) pendingDir.current = next;
    };

    window.addEventListener("keydown", onKey, { passive: false });
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let last = 0;
    let acc = 0;

    const draw = () => {
      const w = COLS * CELL;
      const h = ROWS * CELL;
      ctx.fillStyle = "#0a1216";
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(45,212,191,0.06)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= COLS; x++) {
        ctx.beginPath();
        ctx.moveTo(x * CELL + 0.5, 0);
        ctx.lineTo(x * CELL + 0.5, h);
        ctx.stroke();
      }
      for (let y = 0; y <= ROWS; y++) {
        ctx.beginPath();
        ctx.moveTo(0, y * CELL + 0.5);
        ctx.lineTo(w, y * CELL + 0.5);
        ctx.stroke();
      }

      const food = foodRef.current;
      ctx.fillStyle = "#2dd4bf";
      ctx.beginPath();
      ctx.arc(
        food.x * CELL + CELL / 2,
        food.y * CELL + CELL / 2,
        CELL * 0.32,
        0,
        Math.PI * 2,
      );
      ctx.fill();

      snakeRef.current.forEach((seg, i) => {
        const t = 1 - i / Math.max(snakeRef.current.length, 1);
        ctx.fillStyle = `rgba(13,148,136,${0.45 + t * 0.55})`;
        ctx.fillRect(seg.x * CELL + 1, seg.y * CELL + 1, CELL - 2, CELL - 2);
      });

      if (statusRef.current !== "playing") {
        ctx.fillStyle = "rgba(10,18,22,0.55)";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#f2f7f8";
        ctx.font = "600 16px ui-sans-serif, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(
          statusRef.current === "over"
            ? "Game over — press Restart"
            : "Press an arrow key or WASD to start",
          w / 2,
          h / 2,
        );
      }
    };

    const step = () => {
      dirRef.current = pendingDir.current;
      const head = snakeRef.current[0];
      const next = { ...head };
      if (dirRef.current === "up") next.y -= 1;
      if (dirRef.current === "down") next.y += 1;
      if (dirRef.current === "left") next.x -= 1;
      if (dirRef.current === "right") next.x += 1;

      if (
        next.x < 0 ||
        next.y < 0 ||
        next.x >= COLS ||
        next.y >= ROWS ||
        snakeRef.current.some((s) => s.x === next.x && s.y === next.y)
      ) {
        statusRef.current = "over";
        setStatus("over");
        setBest(writeBest(ID, scoreRef.current));
        return;
      }

      snakeRef.current = [next, ...snakeRef.current];
      if (next.x === foodRef.current.x && next.y === foodRef.current.y) {
        scoreRef.current += 1;
        setScore(scoreRef.current);
        foodRef.current = randomFood(snakeRef.current);
      } else {
        snakeRef.current.pop();
      }
    };

    const loop = (t: number) => {
      if (!last) last = t;
      const dt = t - last;
      last = t;
      const speed = Math.max(70, 140 - scoreRef.current * 3);
      if (statusRef.current === "playing") {
        acc += dt;
        while (acc >= speed) {
          acc -= speed;
          step();
          if (statusRef.current !== "playing") break;
        }
      }
      draw();
      raf = requestAnimationFrame(loop);
    };

    draw();
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const nudge = (dir: Dir) => {
    if (statusRef.current === "over") return;
    if (statusRef.current === "ready") {
      statusRef.current = "playing";
      setStatus("playing");
    }
    if (dir !== OPPOSITE[dirRef.current]) pendingDir.current = dir;
  };

  return (
    <GameShell
      title="Aqua Snake"
      blurb="Endless classic — eat, grow, don't hit yourself."
      score={score}
      best={best}
      status={status}
      controls="Arrows / WASD · on-screen pads on mobile"
      onRestart={reset}
    >
      <div className="flex h-full flex-col items-center justify-center gap-3 p-3">
        <canvas
          ref={canvasRef}
          width={COLS * CELL}
          height={ROWS * CELL}
          className="max-h-full max-w-full rounded-lg border border-white/10"
        />
        <div className="grid grid-cols-3 gap-1.5 sm:hidden">
          <span />
          <Pad label="↑" onPress={() => nudge("up")} />
          <span />
          <Pad label="←" onPress={() => nudge("left")} />
          <Pad label="↓" onPress={() => nudge("down")} />
          <Pad label="→" onPress={() => nudge("right")} />
        </div>
      </div>
    </GameShell>
  );
}

function Pad({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <button
      type="button"
      onClick={onPress}
      className="inline-flex size-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sm font-semibold text-white/80"
    >
      {label}
    </button>
  );
}
