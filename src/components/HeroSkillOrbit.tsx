"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

type PreviewTrack = {
  artist: string;
  title: string;
  src: string;
};

/**
 * Official 30s preview clips (Apple Music / Spotify CDN).
 * Titles matched to the preview source — not ripped full tracks.
 */
const PREVIEW_TRACKS: PreviewTrack[] = [
  {
    artist: "The Weeknd",
    title: "Moth To A Flame",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/6c/99/be/6c99be24-7f24-de03-7647-3ff9581dfc86/mzaf_9493434511982786814.plus.aac.p.m4a",
  },
  {
    artist: "Drake",
    title: "Passionfruit",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/3d/b7/73/3db773ac-bade-82c1-c570-4a699945d1f6/mzaf_13103071700695768982.plus.aac.p.m4a",
  },
  {
    artist: "Kendrick Lamar",
    title: "HUMBLE.",
    src: "https://p.scdn.co/mp3-preview/4e6df1ccb505e0d8a8f79086c321762a2b84bfd8",
  },
  {
    artist: "Eminem",
    title: "Lose Yourself",
    src: "https://p.scdn.co/mp3-preview/cd71f88115b968e4885599849c45f5a20965f4f4",
  },
  {
    artist: "Don Toliver",
    title: "No Idea",
    src: "https://p.scdn.co/mp3-preview/f4ee5e6bf77ea5ac81de6a5b7de4b695aefe8ef1",
  },
  {
    artist: "Kanye West",
    title: "Stronger",
    src: "https://p.scdn.co/mp3-preview/8cfe8a244e465b63018716cd675a09782ff5f931",
  },
  {
    artist: "Backstreet Boys",
    title: "I Want It That Way",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/12/cd/f8/12cdf81c-f174-cd45-9a56-9b2388df9e63/mzaf_2642298639219088626.plus.aac.p.m4a",
  },
  {
    artist: "The Weeknd",
    title: "Starboy",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/11/71/d6/1171d6ad-3c96-e027-2af6-58028426588c/mzaf_15137631797407745471.plus.aac.p.m4a",
  },
  {
    artist: "Travis Scott",
    title: "goosebumps",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f0/60/39/f060399b-690f-2e55-7013-5530cd616d95/mzaf_6001308391779304655.plus.aac.p.m4a",
  },
  {
    artist: "The Police",
    title: "Every Breath You Take",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/6c/b4/79/6cb47947-0860-8788-95b1-a2b0a908f342/mzaf_4654925634744235278.plus.aac.p.m4a",
  },
  {
    artist: "JAY-Z",
    title: "Empire State of Mind",
    src: "https://p.scdn.co/mp3-preview/cfa4fdeeb114b731f020502ac19361de282cbbae",
  },
  {
    artist: "Drake",
    title: "Hotline Bling",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/5b/3f/1d/5b3f1dd5-4efd-b021-49b0-9d14cb08250b/mzaf_12591303768428106622.plus.aac.p.m4a",
  },
  {
    artist: "Kendrick Lamar",
    title: "DNA.",
    src: "https://p.scdn.co/mp3-preview/107655a6c41a8d0f62a53b5573e1d9288a498e68",
  },
  {
    artist: "Future",
    title: "Mask Off",
    src: "https://p.scdn.co/mp3-preview/e0b0055e0d5d4c6513741b840028c0c5579af7f2",
  },
  {
    artist: "Eminem",
    title: "Without Me",
    src: "https://p.scdn.co/mp3-preview/35fc7456c892c11867fe1513b92dc44e9664eaba",
  },
  {
    artist: "The Weeknd",
    title: "Save Your Tears",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8b/38/17/8b3817e4-c0e9-7e02-2654-3e2ecee93603/mzaf_18415642125637540903.plus.aac.p.m4a",
  },
  {
    artist: "Kanye West",
    title: "POWER",
    src: "https://p.scdn.co/mp3-preview/0d5423c5f4d41582149e1ebcf13279964fa76428",
  },
  {
    artist: "Drake",
    title: "Nice For What",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b5/df/23/b5df2301-6d1b-bd29-7521-745cc346fb13/mzaf_15429939059485588664.plus.aac.p.m4a",
  },
  {
    artist: "J. Cole",
    title: "No Role Modelz",
    src: "https://p.scdn.co/mp3-preview/062b69c85ad8361d6d7e484aa798b3596d174306",
  },
  {
    artist: "Don Toliver",
    title: "After Party",
    src: "https://p.scdn.co/mp3-preview/aa5c75b892ac13349826248a278f295377a59264",
  },
  {
    artist: "Kendrick Lamar",
    title: "Alright",
    src: "https://p.scdn.co/mp3-preview/4b5c9d0de5c6c7643ca1d7a488e8b1d8afec1b4e",
  },
  {
    artist: "Eminem",
    title: "Mockingbird",
    src: "https://p.scdn.co/mp3-preview/08091a79bc2152166fafc77960fcd2bf2342eb1a",
  },
  {
    artist: "Kanye West",
    title: "Flashing Lights",
    src: "https://p.scdn.co/mp3-preview/fbd46f2d5b764a86a8e883530054fb346d4c2d07",
  },
  {
    artist: "Drake",
    title: "In My Feelings",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/df/e8/e2/dfe8e281-f90d-a00e-141e-aab9f5b0b0b1/mzaf_8379698669799841165.plus.aac.p.m4a",
  },
  {
    artist: "The Weeknd",
    title: "Popular",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/39/8a/2e/398a2ec2-1b5e-1808-77f2-0a8976b1c448/mzaf_9444766139330891891.plus.aac.p.m4a",
  },
  {
    artist: "JAY-Z & Kanye West",
    title: "Ni**as In Paris",
    src: "https://p.scdn.co/mp3-preview/74a43f4b201a974603ad47f3917d0388e60d28f4",
  },
  {
    artist: "Tyler, The Creator",
    title: "See You Again",
    src: "https://p.scdn.co/mp3-preview/c703198293891e3b276800ea6b187cf7951d3d7d",
  },
  {
    artist: "Kendrick Lamar",
    title: "King Kunta",
    src: "https://p.scdn.co/mp3-preview/8da67ed9ab87b1bce93a71f11c50e022f4ed4b9e",
  },
  {
    artist: "Eminem",
    title: "Stan",
    src: "https://p.scdn.co/mp3-preview/966406ecff01a973669e1457b17fdd7e7089d454",
  },
  {
    artist: "Drake",
    title: "Laugh Now Cry Later",
    src: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/f7/02/9b/f7029bd5-5e2a-c6b5-57d3-b63a1120f227/mzaf_9982180398549200905.plus.aac.p.m4a",
  },
  {
    artist: "Kanye West",
    title: "All Of The Lights",
    src: "https://p.scdn.co/mp3-preview/5225c99f6301a3fbe3bdd9f8af1579ad5416828c",
  },
  {
    artist: "Outkast",
    title: "Hey Ya!",
    src: "https://p.scdn.co/mp3-preview/d24b3c4135ced9157b0ea3015a6bcc048e0c2e3a",
  },
];

type SkillNode = {
  id: string;
  label: string;
  logo: string;
  ring: 0 | 1;
  angle: number;
};

const INNER = [
  { label: "Java 21", logo: "/skills/java.svg" },
  { label: "Spring Boot", logo: "/skills/spring.svg" },
  { label: "Kafka", logo: "/skills/kafka.svg" },
  { label: "Angular", logo: "/skills/angular.svg" },
  { label: "NestJS", logo: "/skills/nestjs.svg" },
  { label: "Flutter", logo: "/skills/flutter.svg" },
] as const;

const OUTER = [
  { label: "Python", logo: "/skills/python.svg" },
  { label: "Machine learning", logo: "/skills/tensorflow.svg" },
  { label: "PostgreSQL", logo: "/skills/postgresql.svg" },
  { label: "Redis", logo: "/skills/redis.svg" },
  { label: "Docker", logo: "/skills/docker.svg" },
  { label: "Systems design", logo: "/skills/systems.svg" },
] as const;

function buildNodes(): SkillNode[] {
  const inner = INNER.map((skill, i) => ({
    id: `in-${skill.label}`,
    label: skill.label,
    logo: skill.logo,
    ring: 0 as const,
    angle: (360 / INNER.length) * i,
  }));
  const outer = OUTER.map((skill, i) => ({
    id: `out-${skill.label}`,
    label: skill.label,
    logo: skill.logo,
    ring: 1 as const,
    angle: (360 / OUTER.length) * i + 180 / OUTER.length,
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
    audio.src = PREVIEW_TRACKS[index].src;
    setTrackIndex(index);
    if (autoplay) {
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
    if (!audio.src) audio.src = PREVIEW_TRACKS[trackIndex].src;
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
      setMagnet({ x: x * 8, y: y * 6 });
      setTilt({ x: x * 6, y: y * -5 });
    },
    [prefersReducedMotion],
  );

  const onPointerLeave = useCallback(() => {
    setMagnet({ x: 0, y: 0 });
    setTilt({ x: 0, y: 0 });
  }, []);

  const track = PREVIEW_TRACKS[trackIndex];
  const innerDuration = playing ? 22 : 34;
  const outerDuration = playing ? 32 : 48;

  return (
    <div className="skill-disc">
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
                <SkillMark
                  key={node.id}
                  node={node}
                  radiusVar="--ring-inner"
                  duration={innerDuration}
                />
              ))}
            </div>
            <div className="skill-field__ring skill-field__ring--outer">
              {NODES.filter((n) => n.ring === 1).map((node) => (
                <SkillMark
                  key={node.id}
                  node={node}
                  radiusVar="--ring-outer"
                  duration={outerDuration}
                  reverse
                />
              ))}
            </div>
          </>
        ) : (
          <ul className="skill-field__static skill-field__static--logos">
            {NODES.map((node) => (
              <li key={node.id}>
                <span className="skill-logo" title={node.label}>
                  {/* Local brand marks; next/image is unnecessary for these SVGs. */}
                  <img src={node.logo} alt="" width={22} height={22} />
                  <span className="sr-only">{node.label}</span>
                </span>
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
                sizes="(max-width: 1024px) 42vw, 16rem"
              />
            </span>
          </button>
          <span className="skill-field__play" aria-hidden>
            {playing ? (
              <Pause className="size-3.5" />
            ) : (
              <Play className="size-3.5" />
            )}
          </span>
        </div>
      </div>

      <div className="skill-field__deck">
        <span className={`skill-orbit__eq${playing ? " is-on" : ""}`} aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </span>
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

function SkillMark({
  node,
  radiusVar,
  duration,
  reverse = false,
}: {
  node: SkillNode;
  radiusVar: string;
  duration: number;
  reverse?: boolean;
}) {
  return (
    <div
      className={`skill-field__slot${reverse ? " is-reverse" : ""}`}
      style={{
        ["--orbit-a" as string]: `${node.angle}deg`,
        ["--orbit-r" as string]: `var(${radiusVar})`,
      }}
    >
      <div
        className="skill-field__keeper"
        style={{ animationDuration: `${duration}s` }}
      >
        <button
          type="button"
          className="skill-logo"
          style={{ transform: "rotate(calc(-1 * var(--orbit-a)))" }}
          aria-label={node.label}
        >
          {/* Local brand marks; next/image is unnecessary for these SVGs. */}
          <img src={node.logo} alt="" width={26} height={26} />
          <span className="skill-logo__name">{node.label}</span>
        </button>
      </div>
    </div>
  );
}
