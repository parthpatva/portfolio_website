"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { portfolio } from "@/data/portfolio";

type Line = { kind: "in" | "out" | "dim"; text: string };

const HELP = [
  "whoami     — identity",
  "stack      — tools I ship with",
  "now        — current role",
  "ping       — fake RTT to a few edges",
  "hash <t>   — SHA-256 of text",
  "music      — how the disc works",
  "clear      — wipe the screen",
  "exit       — back home",
];

function promptLine(cmd: string): Line {
  return { kind: "in", text: `› ${cmd}` };
}

export function LabTerminal({
  onHash,
  onExit,
}: {
  onHash?: (text: string) => void;
  onExit?: () => void;
}) {
  const [lines, setLines] = useState<Line[]>([
    { kind: "dim", text: "parth@lab — type help" },
  ]);
  const [value, setValue] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "nearest" });
  }, [lines]);

  const push = useCallback((next: Line | Line[]) => {
    setLines((prev) => prev.concat(Array.isArray(next) ? next : [next]));
  }, []);

  const run = useCallback(
    async (raw: string) => {
      const cmd = raw.trim();
      if (!cmd) return;
      push(promptLine(cmd));

      const [head, ...rest] = cmd.split(/\s+/);
      const arg = rest.join(" ");

      switch (head.toLowerCase()) {
        case "help":
        case "?":
          push(HELP.map((text) => ({ kind: "out" as const, text })));
          break;
        case "whoami":
          push([
            {
              kind: "out",
              text: `${portfolio.name} — Software Engineer · ${portfolio.location}`,
            },
            {
              kind: "dim",
              text: portfolio.role ?? "Building FinTech platforms",
            },
          ]);
          break;
        case "stack":
          push({
            kind: "out",
            text: "Java 21 · Spring Boot · Kafka · Angular · NestJS · Flutter · Python · PostgreSQL · Redis · Docker",
          });
          break;
        case "now":
          push({
            kind: "out",
            text: "Software Engineer @ Veefin · Mumbai · trade-finance platforms",
          });
          break;
        case "music":
          push({
            kind: "out",
            text: "Click the hero portrait to play 30s previews. Prev/next under the disc. No Spotify tab.",
          });
          break;
        case "clear":
          setLines([{ kind: "dim", text: "parth@lab — type help" }]);
          break;
        case "exit":
        case "quit":
          onExit?.();
          break;
        case "hash":
          if (!arg) {
            push({ kind: "dim", text: "usage: hash <text>" });
            break;
          }
          onHash?.(arg);
          try {
            const data = new TextEncoder().encode(arg);
            const digest = await crypto.subtle.digest("SHA-256", data);
            const hex = [...new Uint8Array(digest)]
              .map((b) => b.toString(16).padStart(2, "0"))
              .join("");
            push({ kind: "out", text: hex });
          } catch {
            push({ kind: "dim", text: "hash failed in this browser" });
          }
          break;
        case "ping": {
          const targets = [
            { name: "vercel", url: "https://parthpatva-com.vercel.app/favicon.ico" },
            { name: "github", url: "https://github.com/favicon.ico" },
            { name: "cloudflare", url: "https://www.cloudflare.com/favicon.ico" },
          ];
          for (const t of targets) {
            const start = performance.now();
            try {
              await fetch(t.url, {
                mode: "no-cors",
                cache: "no-store",
              });
              const ms = Math.round(performance.now() - start);
              push({ kind: "out", text: `${t.name.padEnd(12)} ${ms} ms` });
            } catch {
              push({ kind: "dim", text: `${t.name.padEnd(12)} unreachable` });
            }
          }
          break;
        }
        default:
          push({
            kind: "dim",
            text: `command not found: ${head} — try help`,
          });
      }
    },
    [onExit, onHash, push],
  );

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next = value;
    setValue("");
    void run(next);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "l" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      setLines([{ kind: "dim", text: "parth@lab — type help" }]);
    }
  };

  return (
    <div
      className="lab-panel lab-terminal"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="lab-panel__bar">
        <span className="lab-panel__dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="lab-panel__title">terminal</span>
      </div>
      <div className="lab-terminal__body" role="log" aria-live="polite">
        {lines.map((line, i) => (
          <p key={`${i}-${line.text.slice(0, 12)}`} className={`lab-line is-${line.kind}`}>
            {line.text}
          </p>
        ))}
        <div ref={bottomRef} />
      </div>
      <form className="lab-terminal__form" onSubmit={onSubmit}>
        <span className="lab-terminal__prompt" aria-hidden>
          ›
        </span>
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          className="lab-terminal__input"
          aria-label="Lab terminal command"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          autoComplete="off"
        />
      </form>
    </div>
  );
}
