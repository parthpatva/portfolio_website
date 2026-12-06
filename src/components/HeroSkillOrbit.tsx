"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { stickerDot, stickerWash } from "@/lib/stickers";

type SkillNode = {
  id: string;
  label: string;
  ring: 0 | 1;
  angle: number;
  tone: number;
};

type PreviewTrack = {
  artist: string;
  title: string;
  src: string;
};

/**
 * Official Spotify 30s preview clips (p.scdn.co) — same snippets Spotify serves
 * on public track pages.
 */
const PREVIEW_TRACKS: PreviewTrack[] = [
  {
    artist: "The Weeknd",
    title: "Moth To A Flame",
    src: "https://p.scdn.co/mp3-preview/1115f3c666a5ec714e6c3a29121c863720c4059c",
  },
  {
    artist: "Drake",
    title: "Passionfruit",
    src: "https://p.scdn.co/mp3-preview/be92130f4427d93764889a8f9b711cf32ada0d5e",
  },
  {
    artist: "Kendrick Lamar",
    title: "HUMBLE.",
    src: "https://p.scdn.co/mp3-preview/4e6df1ccb505e0d8a8f79086c321762a2b84bfd8",
  },
  {
    artist: "Don Toliver",
    title: "No Idea",
    src: "https://p.scdn.co/mp3-preview/f4ee5e6bf77ea5ac81de6a5b7de4b695aefe8ef1",
  },
];

const INNER = [
  "Java 21",
  "Spring Boot",
  "Kafka",
  "Angular",
  "NestJS",
  "Flutter",
] as const;

const OUTER = [
  "Python",
  "ML",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Systems Design",
] as const;

function buildNodes(): SkillNode[] {
  const inner = INNER.map((label, i) => ({
    id: `in-${label}`,
    label,
    ring: 0 as const,
    angle: (360 / INNER.length) * i,
    tone: i,
  }));
  const outer = OUTER.map((label, i) => ({
    id: `out-${label}`,
    label,
    ring: 1 as const,
    angle: (360 / OUTER.length) * i + 180 / OUTER.length,
    tone: i + 2,
  }));
  return [...inner, ...outer];
}

const NODES = buildNodes();

export function HeroSkillOrbit() {
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [playing, setPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    audioRef.current = audio;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onEnded = () => {
      setTrackIndex((i) => {
        const next = (i + 1) % PREVIEW_TRACKS.length;
        audio.src = PREVIEW_TRACKS[next].src;
        void audio.play().catch(() => setPlaying(false));
        return next;
      });
    };

    audio.addEventListener("ended", onEnded);
    return () => audio.removeEventListener("ended", onEnded);
  }, []);

  const loadAndMaybePlay = useCallback(async (index: number, autoplay: boolean) => {
    const audio = audioRef.current;
    if (!audio) return;
    const track = PREVIEW_TRACKS[index];
    const wasPlaying = !audio.paused || autoplay;
    audio.src = track.src;
    setTrackIndex(index);
    if (wasPlaying || autoplay) {
      try {
        await audio.play();
      } catch {
        setPlaying(false);
      }
    }
  }, []);

  const toggleMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    if (!audio.src) {
      audio.src = PREVIEW_TRACKS[trackIndex].src;
    }

    try {
      await audio.play();
    } catch {
      setPlaying(false);
    }
  }, [trackIndex]);

  const skipTrack = useCallback(
    (delta: number) => {
      const next =
        (trackIndex + delta + PREVIEW_TRACKS.length) % PREVIEW_TRACKS.length;
      void loadAndMaybePlay(next, playing);
    },
    [loadAndMaybePlay, playing, trackIndex],
  );

  const onPointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      const el = rootRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      setMagnet({ x: x * 7, y: y * 5 });
      setTilt({ x: x * 5, y: y * -4 });
    },
    [prefersReducedMotion],
  );

  const onPointerLeave = useCallback(() => {
    setMagnet({ x: 0, y: 0 });
    setTilt({ x: 0, y: 0 });
  }, []);

  const track = PREVIEW_TRACKS[trackIndex];

  return (
    <div
      ref={rootRef}
      className={`skill-field${prefersReducedMotion ? " is-still" : ""}${
        playing ? " is-playing" : ""
      }`}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              transform: `perspective(900px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
            }
      }
    >
      <div className="skill-field__aura" aria-hidden />

      <div className="skill-field__platter" aria-hidden>
        <span className="skill-field__sheen" />
        <span className="skill-field__groove" />
        <span className="skill-field__groove skill-field__groove--mid" />
        <span className="skill-field__groove skill-field__groove--outer" />
        <span className="skill-field__rim" />
        <span className="skill-field__tick" />
      </div>

      {!prefersReducedMotion ? (
        <>
          <div className="skill-field__ring skill-field__ring--inner">
            {NODES.filter((n) => n.ring === 0).map((node) => (
              <SkillChip
                key={node.id}
                node={node}
                radiusVar="--ring-inner"
                duration={playing ? 22 : 34}
              />
            ))}
          </div>
          <div className="skill-field__ring skill-field__ring--outer">
            {NODES.filter((n) => n.ring === 1).map((node) => (
              <SkillChip
                key={node.id}
                node={node}
                radiusVar="--ring-outer"
                duration={playing ? 32 : 48}
              />
            ))}
          </div>
        </>
      ) : (
        <ul className="skill-field__static">
          {NODES.slice(0, 8).map((node) => (
            <li
              key={node.id}
              className="skill-chip is-open"
              style={{
                ["--chip-ink" as string]: stickerDot(node.tone),
                background: stickerWash(node.tone),
              }}
            >
              <span className="skill-chip__dot" aria-hidden />
              <span className="skill-chip__label">{node.label}</span>
            </li>
          ))}
        </ul>
      )}

      <div
        className="skill-field__core"
        style={{
          transform: `translate(${magnet.x}px, ${magnet.y}px)`,
        }}
      >
        <button
          type="button"
          className="skill-field__photo-hit"
          onClick={() => {
            void toggleMusic();
          }}
          aria-pressed={playing}
          aria-label={
            playing
              ? `Pause ${track.title} by ${track.artist}`
              : `Play ${track.title} by ${track.artist}`
          }
        >
          <span className="skill-field__photo">
            <Image
              src="/profile.jpg"
              alt={portfolio.name}
              fill
              priority
              unoptimized
              className="object-cover object-[center_18%]"
              sizes="(max-width: 1024px) 70vw, 22rem"
            />
          </span>
        </button>
      </div>

      <div className="skill-field__deck">
        <button
          type="button"
          className="skill-field__skip"
          onClick={() => skipTrack(-1)}
          aria-label="Previous track"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
            <path
              fill="currentColor"
              d="M3.5 2.5v11h1.5V8.9L12 13.5V2.5L5 7.1V2.5H3.5z"
            />
          </svg>
        </button>
        <div className="skill-field__now" aria-live="polite">
          <span className="skill-field__now-title">{track.title}</span>
          <span className="skill-field__now-artist">{track.artist}</span>
        </div>
        <button
          type="button"
          className="skill-field__skip"
          onClick={() => skipTrack(1)}
          aria-label="Next track"
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
            <path
              fill="currentColor"
              d="M12.5 2.5v11H11V8.9L4 13.5V2.5l7 4.6V2.5h1.5z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

function SkillChip({
  node,
  radiusVar,
  duration,
}: {
  node: SkillNode;
  radiusVar: string;
  duration: number;
}) {
  const delay = `${(-(node.angle / 360) * duration).toFixed(3)}s`;

  return (
    <div
      className="skill-field__slot"
      style={{
        ["--orbit-a" as string]: `${node.angle}deg`,
        ["--orbit-r" as string]: `var(${radiusVar})`,
        ["--orbit-duration" as string]: `${duration}s`,
      }}
    >
      <div
        className="skill-field__keeper"
        style={{
          animationDuration: `${duration}s`,
        }}
      >
        <button
          type="button"
          className="skill-chip"
          style={{
            transform: `rotate(calc(-1 * var(--orbit-a)))`,
            ["--chip-ink" as string]: stickerDot(node.tone),
            ["--chip-wash" as string]: stickerWash(node.tone),
            animationDuration: `${duration}s`,
            animationDelay: delay,
          }}
          aria-label={node.label}
        >
          <span className="skill-chip__dot" aria-hidden />
          <span className="skill-chip__label">{node.label}</span>
        </button>
      </div>
    </div>
  );
}
