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
import { createDiscBeat } from "@/lib/discBeat";
import { stickerDot, stickerWash } from "@/lib/stickers";

type SkillNode = {
  id: string;
  label: string;
  ring: 0 | 1;
  angle: number;
  tone: number;
};

/** Official Spotify embeds — Weeknd / Drake / Kendrick / Don Toliver */
const SPOTIFY_TRACKS = [
  "spotify:track:0VjIjW4GlUZGOJdwBsbYMG", // The Weeknd — Blinding Lights
  "spotify:track:6DCZcSspjsZt7btrH8brjZ", // Drake — God's Plan
  "spotify:track:7KXjTSCq5nL1LoYtL7XAwS", // Kendrick Lamar — HUMBLE.
  "spotify:track:3VyjsVV24RmBIbWJAeUJNu", // Don Toliver — No Idea
] as const;

type SpotifyEmbedController = {
  loadUri: (uri: string) => void;
  play: () => void;
  pause: () => void;
  resume: () => void;
  togglePlay: () => void;
  addListener: (
    event: "ready" | "playback_update",
    cb: (e: {
      data: {
        isPaused: boolean;
        isBuffering: boolean;
        duration: number;
        position: number;
      };
    }) => void,
  ) => void;
};

type SpotifyIFrameAPI = {
  createController: (
    element: HTMLElement,
    options: { uri: string; width?: number; height?: number },
    callback: (controller: SpotifyEmbedController) => void,
  ) => void;
};

type SpotifyWindow = Window & {
  onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void;
  __spotifyIFrameAPI?: SpotifyIFrameAPI;
};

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

function loadSpotifyApi(): Promise<SpotifyIFrameAPI> {
  const win = window as SpotifyWindow;
  if (win.__spotifyIFrameAPI) return Promise.resolve(win.__spotifyIFrameAPI);

  return new Promise((resolve) => {
    const prev = win.onSpotifyIframeApiReady;
    win.onSpotifyIframeApiReady = (api) => {
      win.__spotifyIFrameAPI = api;
      prev?.(api);
      resolve(api);
    };

    if (!document.querySelector('script[data-spotify-iframe-api="1"]')) {
      const script = document.createElement("script");
      script.src = "https://open.spotify.com/embed/iframe-api/v1";
      script.async = true;
      script.dataset.spotifyIframeApi = "1";
      document.body.appendChild(script);
    }
  });
}

export function HeroSkillOrbit() {
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const spotifyMountRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SpotifyEmbedController | null>(null);
  const beatRef = useRef<ReturnType<typeof createDiscBeat> | null>(null);
  const startedRef = useRef(false);
  const spotifyAudibleRef = useRef(false);
  const wantPlayingRef = useRef(false);
  const fallbackTimerRef = useRef<number | null>(null);
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    beatRef.current = createDiscBeat();
    return () => {
      beatRef.current?.dispose();
      beatRef.current = null;
    };
  }, []);

  useEffect(() => {
    const mount = spotifyMountRef.current;
    if (!mount) return;
    let cancelled = false;

    // Imperative host so React re-renders never wipe Spotify's iframe.
    const host = document.createElement("div");
    mount.replaceChildren(host);

    void loadSpotifyApi().then((api) => {
      if (cancelled || !host.isConnected) return;

      api.createController(
        host,
        {
          uri: SPOTIFY_TRACKS[0],
          width: 300,
          height: 152,
        },
        (controller) => {
          if (cancelled) return;
          controllerRef.current = controller;

          controller.addListener("playback_update", (e) => {
            const audible = !e.data.isPaused && !e.data.isBuffering;
            spotifyAudibleRef.current = audible;

            if (audible) {
              // Spotify won — stop local fallback if it was running.
              beatRef.current?.stop();
              setPlaying(true);
              return;
            }

            if (
              wantPlayingRef.current &&
              beatRef.current?.isPlaying()
            ) {
              setPlaying(true);
              return;
            }

            if (!wantPlayingRef.current) {
              setPlaying(false);
            }
          });
        },
      );
    });

    return () => {
      cancelled = true;
      controllerRef.current?.pause();
      controllerRef.current = null;
      mount.replaceChildren();
    };
  }, []);

  const clearFallbackTimer = () => {
    if (fallbackTimerRef.current != null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  };

  const toggleMusic = useCallback(async () => {
    const controller = controllerRef.current;
    const beat = beatRef.current;

    if (playing || wantPlayingRef.current) {
      wantPlayingRef.current = false;
      clearFallbackTimer();
      controller?.pause();
      beat?.stop();
      spotifyAudibleRef.current = false;
      setPlaying(false);
      return;
    }

    wantPlayingRef.current = true;
    setPlaying(true);

    // Unlock AudioContext in this click so a silent Spotify path can still fall back.
    void beat?.prepare();

    if (controller) {
      // Do NOT loadUri here — it drops the user-gesture and Chrome mutes play().
      if (startedRef.current) {
        controller.resume();
      } else {
        startedRef.current = true;
        controller.play();
      }

      clearFallbackTimer();
      fallbackTimerRef.current = window.setTimeout(() => {
        if (!wantPlayingRef.current || spotifyAudibleRef.current) return;
        // Spotify stayed silent (login wall / blocked) — play local beat.
        void beat?.start();
        setPlaying(true);
      }, 700);
      return;
    }

    await beat?.start();
  }, [playing]);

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
        {/* Opacity 1, covered by the photo — browsers mute opacity:0 media */}
        <div
          ref={spotifyMountRef}
          className="skill-field__spotify"
          aria-hidden
        />

        <button
          type="button"
          className="skill-field__photo-hit"
          onClick={() => {
            void toggleMusic();
          }}
          aria-pressed={playing}
          aria-label={playing ? "Pause track" : "Play track"}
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
