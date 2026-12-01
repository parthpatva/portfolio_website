"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useToast } from "@/components/Toast";
import { portfolio } from "@/data/portfolio";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

type Confetti = {
  id: number;
  x: number;
  y: number;
  color: string;
  rot: number;
  size: number;
};

export function VibeEggs() {
  const { toast } = useToast();
  const prefersReducedMotion = useReducedMotion();
  const [party, setParty] = useState(false);
  const [matrix, setMatrix] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [lines, setLines] = useState<string[]>([
    "parthpatva.sh — type `help` if you're curious.",
  ]);
  const [input, setInput] = useState("");
  const [confetti, setConfetti] = useState<Confetti[]>([]);
  const seq = useRef<string[]>([]);
  const logoClicks = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const termId = useId();

  const burst = useCallback(() => {
    if (prefersReducedMotion) return;
    const colors = ["#2997ff", "#60a5fa", "#f472b6", "#34d399", "#fbbf24", "#c084fc"];
    const pieces: Confetti[] = Array.from({ length: 42 }, (_, i) => ({
      id: Date.now() + i,
      x: 10 + Math.random() * 80,
      y: -10 - Math.random() * 20,
      color: colors[i % colors.length],
      rot: Math.random() * 360,
      size: 6 + Math.random() * 8,
    }));
    setConfetti(pieces);
    window.setTimeout(() => setConfetti([]), 2200);
  }, [prefersReducedMotion]);

  const enableParty = useCallback(
    (source: string) => {
      setParty(true);
      document.documentElement.dataset.vibe = "party";
      burst();
      toast(
        source === "konami"
          ? "Konami unlocked. Chaos mode: on."
          : "You found the party switch. Don't tell LinkedIn.",
      );
      window.setTimeout(() => {
        setParty(false);
        delete document.documentElement.dataset.vibe;
      }, 12000);
    },
    [burst, toast],
  );

  useEffect(() => {
    const onLogo = () => {
      logoClicks.current += 1;
      if (logoClicks.current === 3) {
        toast("Keep going… vibe detected.");
      }
      if (logoClicks.current >= 5) {
        logoClicks.current = 0;
        enableParty("logo");
      }
    };

    const onPhoto = () => {
      burst();
      toast("Caught me mid-trade-finance glow-up.");
    };

    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const typing =
        tag === "INPUT" || tag === "TEXTAREA" || (e.target as HTMLElement)?.isContentEditable;

      if (e.key === "Escape" && terminalOpen) {
        setTerminalOpen(false);
        return;
      }

      if (e.key === "`" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (!typing) {
          e.preventDefault();
          setTerminalOpen((v) => !v);
          return;
        }
      }

      if (typing || terminalOpen) return;

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      seq.current = [...seq.current, key].slice(-KONAMI.length);
      if (seq.current.join(",") === KONAMI.join(",")) {
        seq.current = [];
        enableParty("konami");
      }
    };

    window.addEventListener("vibe:logo", onLogo);
    window.addEventListener("vibe:photo", onPhoto);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("vibe:logo", onLogo);
      window.removeEventListener("vibe:photo", onPhoto);
      window.removeEventListener("keydown", onKey);
    };
  }, [burst, enableParty, terminalOpen, toast]);

  useEffect(() => {
    if (terminalOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [terminalOpen]);

  useEffect(() => {
    if (!matrix || prefersReducedMotion) return;
    const canvas = document.createElement("canvas");
    canvas.className = "pointer-events-none fixed inset-0 z-[60]";
    canvas.style.opacity = "0.18";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const chars = "01PARTHTRADEFINANCE$¥€";
    const fontSize = 14;
    let columns = 0;
    let drops: number[] = [];

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      columns = Math.floor(w / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * -40);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.fillStyle = "rgba(0,0,0,0.08)";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#60a5fa";
      ctx.font = `${fontSize}px ui-monospace, monospace`;
      drops.forEach((y, i) => {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, y * fontSize);
        if (y * fontSize > h && Math.random() > 0.975) drops[i] = 0;
        drops[i] = y + 1;
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.remove();
    };
  }, [matrix, prefersReducedMotion]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const out: string[] = [`› ${raw}`];

    switch (cmd) {
      case "help":
        out.push(
          "commands: whoami · stack · trade · party · matrix · coffee · clear · exit",
        );
        break;
      case "whoami":
        out.push(`${portfolio.name} — engineer shipping trade-finance systems @ Veefin.`);
        break;
      case "stack":
        out.push(
          "Java 21 · Spring Boot · Angular · Kafka · Flutter · Python · a suspicious amount of coffee",
        );
        break;
      case "trade":
        out.push(
          "Import LC → Lodgement → Examination → Retirement → SWIFT. Yes, I dream in MT messages.",
        );
        break;
      case "party":
        enableParty("terminal");
        out.push("party mode primed. confetti inbound.");
        break;
      case "matrix":
        setMatrix((v) => !v);
        out.push(matrix ? "matrix rain: off" : "matrix rain: on (aesthetic only, no pwn)");
        break;
      case "coffee":
        out.push("brewing… ☕ estimated delivery: after one more bugfix.");
        toast("Coffee queued. Productivity +3.");
        break;
      case "clear":
        setLines(["cleared. still watching though."]);
        setInput("");
        return;
      case "exit":
      case "close":
        setTerminalOpen(false);
        out.push("terminal closed. press ` to sneak back in.");
        break;
      case "":
        return;
      default:
        out.push(`command not found: ${cmd}. try help.`);
    }

    setLines((prev) => [...prev, ...out].slice(-40));
    setInput("");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <>
      <AnimatePresence>
        {confetti.map((piece) => (
          <motion.span
            key={piece.id}
            className="pointer-events-none fixed z-[80] rounded-sm"
            style={{
              left: `${piece.x}%`,
              top: `${piece.y}%`,
              width: piece.size,
              height: piece.size * 0.6,
              background: piece.color,
              rotate: piece.rot,
            }}
            initial={{ y: 0, opacity: 1 }}
            animate={{ y: "110vh", opacity: [1, 1, 0], rotate: piece.rot + 240 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8 + Math.random(), ease: "easeIn" }}
          />
        ))}
      </AnimatePresence>

      <AnimatePresence>
        {terminalOpen ? (
          <motion.div
            role="dialog"
            aria-label="Secret terminal"
            aria-describedby={termId}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="fixed bottom-4 left-4 right-4 z-[75] mx-auto max-w-lg overflow-hidden rounded-2xl border border-accent/30 bg-[#070b14]/95 text-sky-100 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:left-auto sm:right-6"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
              <p id={termId} className="font-mono text-xs text-sky-200/80">
                ~/secret · press ` to toggle
              </p>
              <button
                type="button"
                onClick={() => setTerminalOpen(false)}
                className="text-xs text-sky-200/60 hover:text-white"
              >
                esc/exit
              </button>
            </div>
            <div className="max-h-48 space-y-1 overflow-y-auto px-4 py-3 font-mono text-[12px] leading-relaxed text-sky-100/90">
              {lines.map((line, i) => (
                <p key={`${i}-${line.slice(0, 12)}`}>{line}</p>
              ))}
            </div>
            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 border-t border-white/10 px-4 py-2.5"
            >
              <span className="font-mono text-xs text-accent">›</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full bg-transparent font-mono text-xs text-sky-50 outline-none placeholder:text-sky-200/35"
                placeholder="help"
                autoComplete="off"
                spellCheck={false}
              />
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {!terminalOpen ? (
        <button
          type="button"
          onClick={() => setTerminalOpen(true)}
          className="fixed bottom-3 left-3 z-[55] rounded-full px-2 py-1 font-mono text-[10px] text-muted/40 transition hover:text-accent"
          aria-label="Open secret terminal"
          title="psst"
        >
          ~/
        </button>
      ) : null}

      {party ? (
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[50] mix-blend-soft-light"
          style={{
            background:
              "radial-gradient(circle at 20% 20%, rgba(244,114,182,0.18), transparent 40%), radial-gradient(circle at 80% 30%, rgba(41,151,255,0.22), transparent 42%), radial-gradient(circle at 50% 80%, rgba(52,211,153,0.16), transparent 40%)",
            animation: prefersReducedMotion ? undefined : "vibePulse 1.4s ease-in-out infinite",
          }}
        />
      ) : null}
    </>
  );
}

export function triggerVibe(eventName: "logo" | "photo") {
  window.dispatchEvent(new Event(`vibe:${eventName}`));
}
