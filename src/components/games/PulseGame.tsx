"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GameShell } from "@/components/games/GameShell";
import { readBest, writeBest } from "@/components/games/scores";

const ID = "pulse";
const W = 420;
const H = 320;

type Gate = { x: number; gapY: number; gapH: number; scored: boolean };

export function PulseGame({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const yRef = useRef(H / 2);
  const vyRef = useRef(0);
  const gatesRef = useRef<Gate[]>([]);
  const scoreRef = useRef(0);
  const statusRef = useRef<"ready" | "playing" | "over">("ready");
  const holdingRef = useRef(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [status, setStatus] = useState<"ready" | "playing" | "over">("ready");

  const reset = useCallback(() => {
    yRef.current = H / 2;
    vyRef.current = 0;
    gatesRef.current = [];
    scoreRef.current = 0;
    statusRef.current = "ready";
    holdingRef.current = false;
    setScore(0);
    setStatus("ready");
    setBest(readBest(ID));
  }, []);

  useEffect(() => {
    setBest(readBest(ID));
  }, []);

  const begin = useCallback(() => {
    if (statusRef.current === "over") return;
    if (statusRef.current === "ready") {
      statusRef.current = "playing";
      setStatus("playing");
      vyRef.current = -220;
    }
  }, []);

  useEffect(() => {
    if (!active) return;

    const down = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        e.preventDefault();
        holdingRef.current = true;
        begin();
        if (statusRef.current === "playing") vyRef.current = -240;
      }
    };
    const up = (e: KeyboardEvent) => {
      if (e.key === " " || e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        holdingRef.current = false;
      }
    };

    window.addEventListener("keydown", down, { passive: false });
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [active, begin]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let last = 0;
    let spawn = 0;
    const playerX = 88;
    const playerR = 11;

    const loop = (t: number) => {
      if (!last) last = t;
      const dt = Math.min(32, t - last) / 1000;
      last = t;

      if (statusRef.current === "playing") {
        const gravity = holdingRef.current ? 420 : 920;
        vyRef.current += gravity * dt;
        if (holdingRef.current) vyRef.current -= 980 * dt;
        yRef.current += vyRef.current * dt;

        const speed = 140 + scoreRef.current * 3.5;
        spawn -= dt;
        if (spawn <= 0) {
          const gapH = Math.max(78, 128 - scoreRef.current * 1.4);
          const gapY =
            40 + Math.random() * (H - gapH - 80);
          gatesRef.current.push({
            x: W + 20,
            gapY,
            gapH,
            scored: false,
          });
          spawn = Math.max(0.95, 1.55 - scoreRef.current * 0.02);
        }

        gatesRef.current = gatesRef.current
          .map((g) => ({ ...g, x: g.x - speed * dt }))
          .filter((g) => g.x > -40);

        for (const g of gatesRef.current) {
          if (!g.scored && g.x + 18 < playerX) {
            g.scored = true;
            scoreRef.current += 1;
            setScore(scoreRef.current);
          }

          const inX = Math.abs(g.x - playerX) < 18 + playerR * 0.7;
          const inGap =
            yRef.current > g.gapY + playerR &&
            yRef.current < g.gapY + g.gapH - playerR;
          if (inX && !inGap) {
            statusRef.current = "over";
            setStatus("over");
            setBest(writeBest(ID, scoreRef.current));
            break;
          }
        }

        if (yRef.current < playerR || yRef.current > H - playerR) {
          statusRef.current = "over";
          setStatus("over");
          setBest(writeBest(ID, scoreRef.current));
        }
      }

      ctx.fillStyle = "#0a1216";
      ctx.fillRect(0, 0, W, H);

      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "rgba(13,148,136,0.12)");
      sky.addColorStop(1, "rgba(10,18,22,0)");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      for (const g of gatesRef.current) {
        ctx.fillStyle = "rgba(45,212,191,0.55)";
        ctx.fillRect(g.x - 14, 0, 28, g.gapY);
        ctx.fillRect(
          g.x - 14,
          g.gapY + g.gapH,
          28,
          H - (g.gapY + g.gapH),
        );
        ctx.fillStyle = "rgba(255,255,255,0.08)";
        ctx.fillRect(g.x - 14, g.gapY, 28, g.gapH);
      }

      ctx.fillStyle = "#2dd4bf";
      ctx.beginPath();
      ctx.arc(playerX, yRef.current, playerR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.35)";
      ctx.stroke();

      if (statusRef.current !== "playing") {
        ctx.fillStyle = "rgba(10,18,22,0.55)";
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = "#f2f7f8";
        ctx.font = "600 15px ui-sans-serif, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(
          statusRef.current === "over"
            ? "Crashed — press Restart"
            : "Tap / Space to pulse through gates",
          W / 2,
          H / 2,
        );
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const press = (down: boolean) => {
    if (statusRef.current === "over") return;
    holdingRef.current = down;
    if (down) {
      begin();
      if (statusRef.current === "playing") vyRef.current = -240;
    }
  };

  return (
    <GameShell
      title="Pulse Gates"
      blurb="Endless flyer — keep pulsing through shrinking gaps."
      score={score}
      best={best}
      status={status}
      controls="Space / W / click-hold · tap on mobile"
      onRestart={reset}
    >
      <div className="flex h-full flex-col items-center justify-center gap-3 p-3">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className="max-h-full max-w-full touch-none rounded-lg border border-white/10"
          onPointerDown={() => press(true)}
          onPointerUp={() => press(false)}
          onPointerLeave={() => press(false)}
        />
      </div>
    </GameShell>
  );
}
