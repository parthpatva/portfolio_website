"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GameShell } from "@/components/games/GameShell";
import { readBest, writeBest } from "@/components/games/scores";

const ID = "orbit";
const W = 420;
const H = 320;

type Rock = { angle: number; radius: number; size: number; speed: number };

export function OrbitGame({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const angleRef = useRef(0);
  const rocksRef = useRef<Rock[]>([]);
  const spawnRef = useRef(0);
  const scoreRef = useRef(0);
  const statusRef = useRef<"ready" | "playing" | "over">("ready");
  const keysRef = useRef({ left: false, right: false });
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [status, setStatus] = useState<"ready" | "playing" | "over">("ready");

  const reset = useCallback(() => {
    angleRef.current = -Math.PI / 2;
    rocksRef.current = [];
    spawnRef.current = 0;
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

    const begin = () => {
      if (statusRef.current === "over") return;
      if (statusRef.current === "ready") {
        statusRef.current = "playing";
        setStatus("playing");
      }
    };

    const down = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        e.preventDefault();
        keysRef.current.left = true;
        begin();
      }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        e.preventDefault();
        keysRef.current.right = true;
        begin();
      }
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        begin();
      }
    };
    const up = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        keysRef.current.left = false;
      }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        keysRef.current.right = false;
      }
    };

    window.addEventListener("keydown", down, { passive: false });
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let last = 0;
    const cx = W / 2;
    const cy = H / 2;
    const orbitR = 78;
    const playerR = 9;

    const loop = (t: number) => {
      if (!last) last = t;
      const dt = Math.min(32, t - last) / 1000;
      last = t;

      if (statusRef.current === "playing") {
        const turn = (keysRef.current.left ? -1 : 0) + (keysRef.current.right ? 1 : 0);
        angleRef.current += turn * 2.8 * dt;

        spawnRef.current -= dt;
        if (spawnRef.current <= 0) {
          rocksRef.current.push({
            angle: Math.random() * Math.PI * 2,
            radius: 170 + Math.random() * 40,
            size: 7 + Math.random() * 10,
            speed: 55 + Math.random() * 35 + scoreRef.current * 1.2,
          });
          spawnRef.current = Math.max(0.28, 0.85 - scoreRef.current * 0.012);
        }

        const px = cx + Math.cos(angleRef.current) * orbitR;
        const py = cy + Math.sin(angleRef.current) * orbitR;

        rocksRef.current = rocksRef.current
          .map((r) => ({ ...r, radius: r.radius - r.speed * dt }))
          .filter((r) => r.radius > 18);

        for (const r of rocksRef.current) {
          const rx = cx + Math.cos(r.angle) * r.radius;
          const ry = cy + Math.sin(r.angle) * r.radius;
          const dist = Math.hypot(px - rx, py - ry);
          if (dist < playerR + r.size * 0.7) {
            statusRef.current = "over";
            setStatus("over");
            setBest(writeBest(ID, scoreRef.current));
            break;
          }
        }

        if (statusRef.current === "playing") {
          scoreRef.current += dt * 10;
          const rounded = Math.floor(scoreRef.current);
          setScore(rounded);
        }
      }

      ctx.fillStyle = "#0a1216";
      ctx.fillRect(0, 0, W, H);

      const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 160);
      g.addColorStop(0, "rgba(13,148,136,0.18)");
      g.addColorStop(1, "rgba(13,148,136,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, 160, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(45,212,191,0.25)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, orbitR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#0d9488";
      ctx.beginPath();
      ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.fill();

      for (const r of rocksRef.current) {
        const rx = cx + Math.cos(r.angle) * r.radius;
        const ry = cy + Math.sin(r.angle) * r.radius;
        ctx.fillStyle = "rgba(148,163,184,0.85)";
        ctx.beginPath();
        ctx.arc(rx, ry, r.size, 0, Math.PI * 2);
        ctx.fill();
      }

      const px = cx + Math.cos(angleRef.current) * orbitR;
      const py = cy + Math.sin(angleRef.current) * orbitR;
      ctx.fillStyle = "#2dd4bf";
      ctx.beginPath();
      ctx.arc(px, py, playerR, 0, Math.PI * 2);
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
            ? "Hit — press Restart"
            : "Hold ← → or A D to orbit",
          W / 2,
          H / 2,
        );
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const hold = (side: "left" | "right", down: boolean) => {
    if (statusRef.current === "over") return;
    if (down && statusRef.current === "ready") {
      statusRef.current = "playing";
      setStatus("playing");
    }
    keysRef.current[side] = down;
  };

  return (
    <GameShell
      title="Orbit Dodge"
      blurb="Never-ending orbital survival — dodge inbound rocks."
      score={score}
      best={best}
      status={status}
      controls="Hold Left / Right · A D · touch pads"
      onRestart={reset}
    >
      <div className="flex h-full flex-col items-center justify-center gap-3 p-3">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className="max-h-full max-w-full rounded-lg border border-white/10"
        />
        <div className="flex gap-2 sm:hidden">
          <button
            type="button"
            onPointerDown={() => hold("left", true)}
            onPointerUp={() => hold("left", false)}
            onPointerLeave={() => hold("left", false)}
            className="h-11 min-w-[6.5rem] rounded-xl border border-white/15 bg-white/5 text-sm font-semibold text-white/80"
          >
            ← Left
          </button>
          <button
            type="button"
            onPointerDown={() => hold("right", true)}
            onPointerUp={() => hold("right", false)}
            onPointerLeave={() => hold("right", false)}
            className="h-11 min-w-[6.5rem] rounded-xl border border-white/15 bg-white/5 text-sm font-semibold text-white/80"
          >
            Right →
          </button>
        </div>
      </div>
    </GameShell>
  );
}
